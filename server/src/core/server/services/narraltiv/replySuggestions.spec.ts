import crypto from "crypto";

import { Config } from "coral-server/config";
import { MongoContext } from "coral-server/data/context";
import { Fetch } from "coral-server/services/fetch";

import {
  parseSuggestions,
  replySuggestionsEnabled,
  suggestReplies,
} from "./replySuggestions";

const config = (url: string, secret: string) =>
  ({
    get: (k: string) =>
      k === "narraltiv_labeller_url"
        ? url
        : k === "narraltiv_labeller_secret"
        ? secret
        : undefined,
  } as unknown as Config);

const request = {
  body: "Kommentar",
  parent_body: null,
  story_title: "Titel",
  story_url: "https://example.com/a",
  style: null,
};

it("is enabled only with the flag and full config", () => {
  const on = { narraltiv: { replySuggestions: true } };
  expect(replySuggestionsEnabled(config("http://l", "s"), on)).toBe(true);
  expect(replySuggestionsEnabled(config("", "s"), on)).toBe(false);
  expect(replySuggestionsEnabled(config("http://l", ""), on)).toBe(false);
  expect(replySuggestionsEnabled(config("http://l", "s"), {})).toBe(false);
  expect(
    replySuggestionsEnabled(config("http://l", "s"), {
      narraltiv: { replyStyle: "x" },
    })
  ).toBe(false);
});

it("keeps valid suggestions only, at most three", () => {
  expect(
    parseSuggestions({
      suggestions: [
        { strategy: "A", text: "a" },
        { strategy: 1, text: "b" },
        { text: " " },
        null,
        { strategy: "C", text: "c" },
        { strategy: "D", text: "d" },
      ],
    })
  ).toEqual([
    { strategy: "A", text: "a" },
    { strategy: "", text: "b" },
    { strategy: "C", text: "c" },
  ]);
  expect(parseSuggestions(null)).toEqual([]);
  expect(parseSuggestions({ suggestions: "x" })).toEqual([]);
});

it("signs the request like Coral webhooks and logs the result", async () => {
  const insertOne = jest.fn();
  const mongo = {
    live: { collection: () => ({ insertOne }) },
  } as unknown as MongoContext;
  const fetch = jest.fn(async () => ({
    ok: true,
    json: async () => ({
      suggestions: [{ strategy: "A", text: "a" }],
      model: "m",
    }),
  })) as unknown as Fetch & jest.Mock;
  const now = new Date();

  const record = await suggestReplies(
    mongo,
    config("http://labeller/", "s3cret"),
    "t",
    { id: "u" },
    "c",
    request,
    now,
    fetch
  );

  const [url, options] = (fetch as jest.Mock).mock.calls[0] as [
    string,
    { body: string; headers: Record<string, string> }
  ];
  expect(url).toBe("http://labeller/reply");
  const expected = crypto
    .createHmac("sha256", "s3cret")
    .update(options.body)
    .digest("hex");
  expect(options.headers["X-Coral-Signature"]).toBe(`sha256=${expected}`);
  expect(JSON.parse(options.body)).toEqual(request);
  expect(record).toMatchObject({
    tenantID: "t",
    commentID: "c",
    moderatorID: "u",
    model: "m",
    suggestions: [{ strategy: "A", text: "a" }],
    events: [],
  });
  expect(insertOne).toHaveBeenCalledWith(record);
});

it("fails without config or on a labeller error", async () => {
  const mongo = {} as MongoContext;
  const fetch = jest.fn(async () => ({ ok: false, status: 502 }));
  await expect(
    suggestReplies(
      mongo,
      config("", ""),
      "t",
      { id: "u" },
      "c",
      request,
      new Date(),
      fetch as unknown as Fetch
    )
  ).rejects.toThrow();
  await expect(
    suggestReplies(
      mongo,
      config("http://l", "s"),
      "t",
      { id: "u" },
      "c",
      request,
      new Date(),
      fetch as unknown as Fetch
    )
  ).rejects.toThrow();
});
