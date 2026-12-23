community-suspendModal-emailTemplate =
  Hallo { $username },
  
  Entsprechend den Community-Richtlinien von { $organizationName } wurdest Du vorübergehend suspendiert. Während der Sperrung kannst Du keine Kommentare verfassen, andere Beiträge melden oder mit anderen Kommentatoren interagieren. Du kannst nach { framework-timeago-time } wieder an der Unterhaltung teilnehmen.

## narraltiv
moderate-navigation-reported = Gemeldet
moderate-navigation-pending = Wartend
moderate-navigation-unmoderated = Unmoderiert
moderate-navigation-approved = Freigegeben
moderate-navigation-rejected = Abgelehnt
moderate-navigation-forReview = Zur Prüfung
moderate-navigation-all = Alle
moderate-emptyQueue-all = Keine Kommentare.
narraltiv-conversation-approveButton = Freigeben
narraltiv-conversation-approved = Freigegeben
conversation-modal-rejectButton = <icon></icon>Ablehnen
conversation-modal-rejectButton-rejected = <icon></icon>Abgelehnt
narraltiv-context-tab-context = Kontext
narraltiv-context-tab-article = Artikel
narraltiv-article-section = Ressort
narraltiv-article-author = Autor:in
narraltiv-article-published = Veröffentlicht
narraltiv-article-comments = Veröffentlichte Kommentare
narraltiv-article-unmoderated = Unmoderiert
narraltiv-article-pending = Wartend
narraltiv-article-reported = Gemeldet
narraltiv-article-rejected = Abgelehnt
narraltiv-article-open = Artikel öffnen
narraltiv-article-moderate = Diesen Artikel moderieren
narraltiv-shard-all = Ganze Queue
narraltiv-shard-label =
  .aria-label = Aufteilung
narraltiv-labels-all = Alle Lanes
narraltiv-labels-unlabeled = Ohne Label
narraltiv-banModal-sendEmail = Nutzer:in per E-Mail benachrichtigen
narraltiv-comment-openFrontend = Im Artikel öffnen
narraltiv-recommendations-title = Empfehlung
narraltiv-recommendations-reject = Ablehnung empfohlen
narraltiv-recommendations-rejectShort = Ablehnen
narraltiv-recommendations-releaseShort = Freigeben
narraltiv-recommendations-release = Freigabe empfohlen
narraltiv-recommendations-scoreInfo-title = Was ist der PScore?
narraltiv-recommendations-scoreInfo-body = Der PScore kommt aus Pauls Modell, gelernt aus früheren Entscheidungen der TSP-Moderation. Er schätzt, wie wahrscheinlich ihr einen Kommentar ablehnt. Dafür liest er Kommentar, Bezugskommentar, Artikeltitel und Ressort sowie die bisherige Ablehnungsquote der Person. Bis 6,2 % empfiehlt er Freigeben, ab 98,8 % Ablehnen, dazwischen entscheidet ihr. In der Stichprobe vom 22.12. lagen 62 von 64 Empfehlungen richtig.
narraltiv-recommendations-scoreInfo-button =
  .aria-label = Was ist der PScore?
queue-sortMenu-newest = Neueste zuerst
queue-sortMenu-oldest = Älteste zuerst
narraltiv-sortMenu-confidenceDesc = Höchste % zuerst
narraltiv-sortMenu-confidenceAsc = Niedrigste % zuerst
narraltiv-labels-categories = Merkmale
narraltiv-labels-score =
  .title = PScore: Wahrscheinlichkeit einer Ablehnung
narraltiv-conversation-parentOfSelected = Bezugskommentar
narraltiv-conversation-showAll = Ganzen Thread zeigen ({ $count })
narraltiv-conversation-showPath = Nur den Pfad zu diesem Kommentar
narraltiv-hotkeys-contextTab = Kontext zeigen
narraltiv-hotkeys-articleTab = Artikel zeigen
narraltiv-user-history-title = Kommentarhistorie
narraltiv-user-history-allTime = Gesamter Zeitraum
narraltiv-user-history-recent = Letzte { $value } { $unit ->
    [day] { $value ->
      [1] Tag
     *[other] Tage
    }
    [hour] Stunden
   *[other] { $unit }
  }: { $rate } % abgelehnt von { $submitted }
narraltiv-queue-otherUser = Andere Person geöffnet
narraltiv-queue-backToAuthor = Zurück zur Verfasser:in
narraltiv-lanes-title = Lanes
narraltiv-lanes-collapse =
    .title = Lanes einklappen
    .aria-label = Lanes einklappen
narraltiv-lanes-expand =
    .title = Lanes ausklappen
    .aria-label = Lanes ausklappen
narraltiv-conversation-replies = { $count ->
    [one] 1 Antwort
   *[other] { $count } Antworten
  }
narraltiv-conversation-hideReplies = Antworten ausblenden
narraltiv-conversation-neighbors = Weitere Threads zu diesem Artikel ({ $count })
narraltiv-conversation-closeThread = ▴ Thread zuklappen
narraltiv-card-reject = Ablehnen
narraltiv-card-rejected = Abgelehnt
narraltiv-card-training-on =
    .title = Geht ins KI-Training (deine Einstellung). Klicken, um diese Entscheidung auszunehmen.
    .aria-label = KI-Training: an
narraltiv-card-training-off =
    .title = Geht nicht ins KI-Training (deine Einstellung). Klicken, um diese Entscheidung einzubeziehen.
    .aria-label = KI-Training: aus
narraltiv-card-training-on-exception =
    .title = Ausnahme: Diese Entscheidung geht ins KI-Training. Klicken zum Zurücksetzen.
    .aria-label = KI-Training: an, Ausnahme
narraltiv-card-training-off-exception =
    .title = Ausnahme: Diese Entscheidung geht nicht ins KI-Training. Klicken zum Zurücksetzen.
    .aria-label = KI-Training: aus, Ausnahme
narraltiv-aiTraining-on =
    .title = KI-Training an: Deine Entscheidungen dürfen fürs Training genutzt werden. Klicken zum Ausschalten.
    .aria-label = KI-Training: an
narraltiv-aiTraining-off =
    .title = KI-Training aus: Deine Entscheidungen werden nicht fürs Training genutzt. Klicken zum Einschalten.
    .aria-label = KI-Training: aus

## narraltiv: Antwortvorschläge (versteckt)

narraltiv-userMenu-replyStyle = Antwortstil
narraltiv-replyStyle-title = Antwortstil
narraltiv-replyStyle-description = Ton, Anrede, Grußformel, Länge. Leer lassen für den Standardstil.
narraltiv-replyStyle-cancel = Abbrechen
narraltiv-replyStyle-save = Speichern
narraltiv-replyStyle-error = Speichern hat nicht geklappt.
narraltiv-replySuggestions-suggest = Antwort vorschlagen
narraltiv-replySuggestions-loading = Vorschläge werden geschrieben…
narraltiv-replySuggestions-error = Vorschläge konnten nicht geladen werden.
narraltiv-replySuggestions-empty = Keine Vorschläge.
narraltiv-replySuggestions-copy = Kopieren
narraltiv-replySuggestions-copied = Kopiert
narraltiv-replySuggestions-open = Im Kommentarbereich öffnen

## Allgemein

general-notAvailable = Nicht verfügbar
general-none = Keine
general-noTextContent = Kein Textinhalt
general-archived = Archiviert

storyStatus-open = Offen
storyStatus-closed = Geschlossen
storyStatus-archiving = Wird archiviert
storyStatus-archived = Archiviert
storyStatus-unarchiving = Wird wiederhergestellt

role-admin = Admin
role-moderator = Moderator:in
role-siteModerator = Site-Moderator:in
role-organizationModerator = Organisations-Moderator:in
role-staff = Redaktion
role-member = Mitglied
role-commenter = Kommentator:in
role-plural-admin = Admins
role-plural-moderator = Moderator:innen
role-plural-staff = Redaktion
role-plural-member = Mitglieder
role-plural-commenter = Kommentator:innen

comments-react =
  .aria-label = {$count ->
    [0] {$reaction} Kommentar von {$username}
    *[other] {$reaction} ({$count}) Kommentar von {$username}
  }
comments-reacted =
  .aria-label = {$count ->
    [0] {$reaction} Kommentar von {$username}
    [one] {$reaction} Kommentar von {$username}
    *[other] {$reaction} ({$count}) Kommentar von {$username}
  }

admin-paginatedSelect-filter =
  .aria-label = Ergebnisse filtern

userStatus-active = Aktiv
userStatus-banned = Gesperrt
userStatus-siteBanned = Für Site gesperrt
userStatus-banned-all = Gesperrt (alle)
userStatus-banned-count = Gesperrt ({$count})
userStatus-suspended = Vorübergehend gesperrt
userStatus-premod = Immer vorab moderieren
userStatus-warned = Verwarnt

## Navigation

navigation-moderate = Moderieren
navigation-community = Community
navigation-stories = Artikel
navigation-configure = Konfigurieren
navigation-dashboard = Dashboard
navigation-reports = DSA-Meldungen

userMenu-signOut = Abmelden
userMenu-viewLatestRelease = Neueste Version ansehen
userMenu-reportBug = Fehler melden oder Feedback geben
userMenu-popover =
  .description = Dialog des Nutzermenüs mit Links und Aktionen

sites-selector-allSites = Alle Sites
site-filter-option-allSites = Alle Sites
site-selector-all-sites = Alle Sites
stories-filter-sites-allSites = Alle Sites
stories-filter-statuses = Status
stories-column-site = Site
stories-filter-sites = Site

site-search-searchButton =
  .aria-label = Suchen
site-search-textField =
  .aria-label = Nach Site-Namen suchen
  .placeholder = Nach Site-Namen suchen
site-search-none-found = Keine Sites zu dieser Suche gefunden

stories-column-actions = Aktionen
stories-column-rescrape = Neu einlesen
stories-openInfoDrawer =
  .aria-label = Details öffnen
stories-actions-popover =
  .description = Dropdown für Artikel-Aktionen
stories-actions-rescrape = Neu einlesen
stories-actions-close = Artikel schließen
stories-actions-open = Artikel öffnen
stories-actions-archive = Artikel archivieren
stories-actions-unarchive = Artikel wiederherstellen
stories-actions-isUnarchiving = Wird wiederhergestellt

moderate-section-selector-allSections = Alle Ressorts
moderate-section-selector-uncategorized = Ohne Ressort
moderate-section-uncategorized = Ohne Ressort

## Entscheidungsverlauf

decisionHistory-popover =
  .description = Dialog mit dem Entscheidungsverlauf
decisionHistory-youWillSeeAList =
  Hier erscheint eine Liste deiner Moderationsentscheidungen.
decisionHistory-showMoreButton =
  Mehr anzeigen
decisionHistory-yourDecisionHistory = Deine Entscheidungen
decisionHistory-rejectedCommentBy = Kommentar von <Username></Username> abgelehnt
decisionHistory-approvedCommentBy = Kommentar von <Username></Username> freigegeben
decisionHistory-goToComment = Zum Kommentar

## Moderation

moderate-navigation-comment-count = { SHORT_NUMBER($count) }

moderate-marker-preMod = Vorab-Moderation
moderate-marker-link = Link
moderate-marker-bannedWord = Verbotenes Wort
moderate-marker-bio = Bio
moderate-marker-illegal = Möglicherweise rechtswidriger Inhalt
moderate-marker-possibleBannedWord = Mögliches verbotenes Wort
moderate-marker-suspectWord = Verdächtiges Wort
moderate-marker-possibleSuspectWord = Mögliches verdächtiges Wort
moderate-marker-spam = Spam
moderate-marker-spamDetected = Spam erkannt
moderate-marker-toxic = Toxisch
moderate-marker-recentHistory = Jüngster Verlauf
moderate-marker-bodyCount = Textlänge
moderate-marker-offensive = Anstößig
moderate-marker-abusive = Beleidigend
moderate-marker-newCommenter = Neue:r Kommentator:in
moderate-marker-repeatPost = Wiederholter Kommentar
moderate-marker-other = Sonstiges
moderate-marker-preMod-userEmail = E-Mail der Nutzer:in

moderate-markers-details = Details
moderate-flagDetails-latestReports = Neueste Meldungen
moderate-flagDetails-offensive = Anstößig
moderate-flagDetails-abusive = Beleidigend
moderate-flagDetails-spam = Spam
moderate-flagDetails-bio = Bio
moderate-flagDetails-other = Sonstiges
moderate-flagDetails-illegalContent = Möglicherweise rechtswidriger Inhalt
moderate-flagDetails-viewDSAReport = DSA-Meldung ansehen
moderate-card-flag-details-anonymousUser = Anonyme Nutzer:in
moderate-flagDetails-toxicityScore = Toxizitätswert
moderate-toxicityLabel-likely = Wahrscheinlich <score></score>
moderate-toxicityLabel-unlikely = Unwahrscheinlich <score></score>
moderate-toxicityLabel-maybe = Möglich <score></score>

moderate-linkDetails-label = Link zu diesem Kommentar kopieren
narraltiv-linkDetails-label = Kommentar öffnen
moderate-in-stream-link-copy = Im Kommentarbereich
moderate-in-moderation-link-copy = In der Moderation

moderate-decisionDetails-decisionLabel = Entscheidung
moderate-decisionDetails-rejected = Abgelehnt
moderate-decisionDetails-reasonLabel = Grund
moderate-decisionDetails-lawBrokenLabel = Verletztes Gesetz
moderate-decisionDetails-customReasonLabel = Eigener Grund
moderate-decisionDetails-detailedExplanationLabel = Ausführliche Begründung

moderate-emptyQueue-pending = Gut gemacht! Keine wartenden Kommentare mehr.
moderate-emptyQueue-reported = Gut gemacht! Keine gemeldeten Kommentare mehr.
moderate-emptyQueue-unmoderated = Gut gemacht! Alle Kommentare sind moderiert.
moderate-emptyQueue-rejected = Keine abgelehnten Kommentare.
moderate-emptyQueue-approved = Keine freigegebenen Kommentare.

moderate-comment-edited = (bearbeitet)
moderate-comment-inReplyTo = Antwort auf <Username></Username>
moderate-comment-viewContext = Kontext anzeigen
moderate-comment-viewConversation = Unterhaltung anzeigen
moderate-comment-rejectButton =
  .aria-label = Ablehnen
moderate-comment-approveButton =
  .aria-label = Freigeben
moderate-comment-decision = Entscheidung
moderate-comment-story = Artikel
moderate-comment-storyLabel = Kommentar zu
moderate-comment-moderateStory = Artikel moderieren
moderate-comment-featureText = Hervorheben
moderate-comment-featuredText = Hervorgehoben
moderate-comment-moderatedBy = Moderiert von
moderate-comment-moderatedBySystem = System
moderate-comment-play-gif = GIF abspielen
moderate-comment-load-video = Video laden

moderate-single-goToModerationQueues = Zu den Moderations-Queues
moderate-single-singleCommentView = Einzelansicht

moderate-queue-viewNew =
  { $count ->
    [1] {$count} neuen Kommentar anzeigen
    *[other] {$count} neue Kommentare anzeigen
  }

moderate-comment-deleted-body =
  Dieser Kommentar ist nicht mehr verfügbar. Die Verfasser:in hat das Konto gelöscht.

moderate-searchBar-allStories = Alle Artikel
  .title = Alle Artikel
moderate-searchBar-noStories = Keine Artikel zu deiner Suche gefunden
moderate-searchBar-stories = Artikel:
moderate-searchBar-searchButton = Suchen
moderate-searchBar-titleNotAvailable =
  .title = Titel nicht verfügbar
moderate-searchBar-comboBox =
  .aria-label = Artikel suchen oder direkt aufrufen
moderate-searchBar-searchForm =
  .aria-label = Artikel
moderate-searchBar-currentlyModerating =
  .title = Wird gerade moderiert
moderate-searchBar-searchResults = Suchergebnisse
moderate-searchBar-searchResultsMostRecentFirst = Suchergebnisse (neueste zuerst)
moderate-searchBar-searchResultsMostRelevantFirst = Suchergebnisse (relevanteste zuerst)
moderate-searchBar-moderateAllStories = Alle Artikel moderieren
moderate-searchBar-comboBoxTextField =
  .aria-label = Artikel suchen oder direkt aufrufen …
  .placeholder = Suche nach Titel, Autor:in, URL, ID usw.
moderate-searchBar-goTo = Gehe zu
moderate-searchBar-seeAllResults = Alle Ergebnisse anzeigen

moderateCardDetails-tab-info = Info
moderateCardDetails-tab-decision = Entscheidung
moderateCardDetails-tab-edits = Bearbeitungsverlauf
moderateCardDetails-tab-automatedActions = Automatische Aktionen
moderateCardDetails-tab-reactions = Reaktionen
moderateCardDetails-tab-reactions-loadMore = Mehr laden
moderateCardDetails-tab-noIssuesFound = Keine Auffälligkeiten
moderateCardDetails-tab-missingPhase = Nicht ausgeführt
moderateCardDetails-tab-externalMod-status = Status
moderateCardDetails-tab-externalMod-flags = Markierungen
moderateCardDetails-tab-externalMod-tags = Tags
moderateCardDetails-tab-externalMod-none = Keine
moderateCardDetails-tab-externalMod-approved = Freigegeben
moderateCardDetails-tab-externalMod-rejected = Abgelehnt
moderateCardDetails-tab-externalMod-premod = Vorab moderiert
moderateCardDetails-tab-externalMod-systemWithheld = Vom System zurückgehalten

## Nutzer:innen-Details

moderate-user-drawer-email =
  .title = E-Mail-Adresse
moderate-user-drawer-created-at =
  .title = Konto erstellt am
moderate-user-drawer-member-id =
  .title = Mitglieds-ID
moderate-user-drawer-external-profile-URL =
  .title = Externe Profil-URL
moderate-user-drawer-external-profile-URL-link = Externe Profil-URL
moderate-user-drawer-tab-all-comments = Alle Kommentare
moderate-user-drawer-tab-rejected-comments = Abgelehnt
moderate-user-drawer-tab-account-history = Kontoverlauf
moderate-user-drawer-tab-notes = Interne Anmerkungen
moderate-user-drawer-load-more = Mehr laden
moderate-user-drawer-all-no-comments = {$username} hat noch keine Kommentare geschrieben.
moderate-user-drawer-rejected-no-comments = {$username} hat keine abgelehnten Kommentare.
moderate-user-drawer-user-not-found = Nutzer:in nicht gefunden.
moderate-user-drawer-status-label = Status:
moderate-user-drawer-bio-title = Bio
moderate-user-drawer-username-not-available = Nutzername nicht verfügbar
moderate-user-drawer-username-not-available-tooltip-title = Nutzername nicht verfügbar
moderate-user-drawer-username-not-available-tooltip-body = Die Nutzer:in hat die Kontoeinrichtung nicht abgeschlossen.

moderate-user-drawer-account-history-system = <icon></icon> System
moderate-user-drawer-account-history-suspension-ended = Vorübergehende Sperre beendet
moderate-user-drawer-account-history-suspension-removed = Vorübergehende Sperre aufgehoben
moderate-user-drawer-account-history-banned = Gesperrt
moderate-user-drawer-account-history-account-domain-or-alias-banned =
  Domain oder Alias des Kontos gesperrt
moderate-user-drawer-account-history-ban-removed = Sperre aufgehoben
moderate-user-drawer-account-history-site-banned = Für Site gesperrt
moderate-user-drawer-account-history-site-ban-removed = Site-Sperre aufgehoben
moderate-user-drawer-account-history-no-history = Für dieses Konto gibt es noch keine Aktionen
moderate-user-drawer-username-change = Nutzername geändert
moderate-user-drawer-username-change-new = Neu:
moderate-user-drawer-username-change-old = Alt:
moderate-user-drawer-account-history-premod-set = Immer vorab moderieren
moderate-user-drawer-account-history-premod-removed = Vorab-Moderation aufgehoben
moderate-user-drawer-account-history-modMessage-sent = Nachricht gesendet
moderate-user-drawer-account-history-modMessage-acknowledged = Nachricht bestätigt am { $acknowledgedAt }
moderate-user-drawer-newCommenter = Neue:r Kommentator:in

moderate-user-drawer-suspension =
  Vorübergehende Sperre, { $value } { $unit ->
    [second] { $value ->
      [1] Sekunde
      *[other] Sekunden
    }
    [minute] { $value ->
      [1] Minute
      *[other] Minuten
    }
    [hour] { $value ->
      [1] Stunde
      *[other] Stunden
    }
    [day] { $value ->
      [1] Tag
      *[other] Tage
    }
    [week] { $value ->
      [1] Woche
      *[other] Wochen
    }
    [month] { $value ->
      [1] Monat
      *[other] Monate
    }
    [year] { $value ->
      [1] Jahr
      *[other] Jahre
    }
    *[other] unbekannte Einheit
  }

moderate-user-drawer-deleteAccount-popover =
  .description = Menü zum Löschen eines Nutzerkontos
moderate-user-drawer-deleteAccount-button =
  .aria-label = Konto löschen
moderate-user-drawer-deleteAccount-popover-confirm = Zur Bestätigung „{ $text }“ eingeben
moderate-user-drawer-deleteAccount-popover-title = Konto löschen
moderate-user-drawer-deleteAccount-popover-username = Nutzername
moderate-user-drawer-deleteAccount-popover-header-description = Das Löschen des Kontos wird
moderate-user-drawer-deleteAccount-popover-description-list-removeComments = alle Kommentare dieser Nutzer:in aus der Datenbank entfernen.
moderate-user-drawer-deleteAccount-popover-description-list-deleteAll = alle Daten dieses Kontos löschen. Die Nutzer:in
  kann danach mit derselben E-Mail-Adresse ein neues Konto anlegen. Wenn du die Nutzer:in stattdessen sperren und
  den Verlauf behalten willst, klicke auf „ABBRECHEN“ und nutze das Status-Dropdown unter dem Nutzernamen.
moderate-user-drawer-deleteAccount-popover-callout = Damit werden alle Daten dieser Nutzer:in entfernt
moderate-user-drawer-deleteAccount-popover-timeframe = Das wird in 24 Stunden wirksam.
moderate-user-drawer-deleteAccount-popover-cancelButton = Abbrechen
moderate-user-drawer-deleteAccount-popover-deleteButton = Löschen

moderate-user-drawer-deleteAccount-scheduled-callout = Löschung der Nutzer:in aktiviert
moderate-user-drawer-deleteAccount-scheduled-timeframe = Die Löschung erfolgt am { $deletionDate }.
moderate-user-drawer-deleteAccount-scheduled-cancelDeletion = Löschung abbrechen

moderate-user-drawer-user-scheduled-deletion = Löschung der Nutzer:in geplant
moderate-user-drawer-user-deletion-canceled = Löschung der Nutzer:in abgebrochen
moderate-user-drawer-account-history-deletion-scheduled = Löschung geplant für { $createdAt }
moderate-user-drawer-account-history-canceled-at = Abgebrochen am { $createdAt }
moderate-user-drawer-account-history-updated-at = Aktualisiert am { $createdAt }

moderate-user-drawer-recent-history-title = Jüngster Kommentarverlauf
moderate-user-drawer-recent-history-calculated =
  Berechnet über die letzten { framework-timeago-time }
moderate-user-drawer-recent-history-rejected = Abgelehnt
moderate-user-drawer-recent-history-tooltip-title = Wie wird das berechnet?
moderate-user-drawer-recent-history-tooltip-body =
  Abgelehnte Kommentare ÷ (abgelehnte + veröffentlichte Kommentare).
  Admins können den Schwellenwert unter Konfigurieren > Moderation ändern.
moderate-user-drawer-recent-history-tooltip-button =
  .aria-label = Hinweis zum Kommentarverlauf ein-/ausblenden
moderate-user-drawer-recent-history-tooltip-submitted = Eingereicht

moderate-user-drawer-notes-field =
  .placeholder = Interne Anmerkung schreiben …
moderate-user-drawer-notes-button = Anmerkung hinzufügen
moderatorNote-left-by = Verfasst von
moderatorNote-delete = Löschen

moderate-user-drawer-all-comments-archiveThreshold-allOfThisUsers =
  Alle Kommentare dieser Nutzer:in aus den letzten { $value } { $unit ->
    [second] { $value ->
      [1] Sekunde
      *[other] Sekunden
    }
    [minute] { $value ->
      [1] Minute
      *[other] Minuten
    }
    [hour] { $value ->
      [1] Stunde
      *[other] Stunden
    }
    [day] { $value ->
      [1] Tag
      *[other] Tage
    }
    [week] { $value ->
      [1] Woche
      *[other] Wochen
    }
    [month] { $value ->
      [1] Monat
      *[other] Monate
    }
    [year] { $value ->
      [1] Jahr
      *[other] Jahre
    }
    *[other] unbekannte Einheit
  }.

## Zur Prüfung

moderate-forReview-reviewedButton =
  .aria-label = Geprüft
moderate-forReview-markAsReviewedButton =
  .aria-label = Als geprüft markieren
moderate-forReview-time = Zeit
moderate-forReview-comment = Kommentar
moderate-forReview-reportedBy = Gemeldet von
moderate-forReview-reason = Grund
moderate-forReview-description = Beschreibung
moderate-forReview-reviewed = Geprüft

moderate-forReview-detectedBannedWord = Verbotenes Wort
moderate-forReview-detectedLinks = Links
moderate-forReview-detectedNewCommenter = Neue:r Kommentator:in
moderate-forReview-detectedPreModUser = Vorab moderierte Nutzer:in
moderate-forReview-detectedRecentHistory = Jüngster Verlauf
moderate-forReview-detectedRepeatPost = Wiederholter Kommentar
moderate-forReview-detectedSpam = Spam
moderate-forReview-detectedSuspectWord = Verdächtiges Wort
moderate-forReview-detectedToxic = Toxische Sprache
moderate-forReview-reportedAbusive = Beleidigend
moderate-forReview-reportedBio = Bio der Nutzer:in
moderate-forReview-reportedOffensive = Anstößig
moderate-forReview-reportedOther = Sonstiges
moderate-forReview-reportedSpam = Spam

moderate-archived-queue-title = Dieser Artikel ist archiviert
moderate-archived-queue-noModerationActions =
  Bei archivierten Artikeln sind keine Moderationsaktionen möglich.
moderate-archived-queue-toPerformTheseActions =
  Stelle den Artikel wieder her, um zu moderieren.

## Community

community-emptyMessage = Niemand in der Community passt zu deiner Suche.

community-filter-searchField =
  .placeholder = Nach Nutzername oder E-Mail-Adresse suchen …
  .aria-label = Nach Nutzername oder E-Mail-Adresse suchen
community-filter-searchButton =
  .aria-label = Suchen
community-filter-roleSelectField =
  .aria-label = Nach Rolle suchen
community-filter-statusSelectField =
  .aria-label = Nach Status suchen

community-changeRoleButton =
  .aria-label = Rolle ändern

community-assignMySitesToModerator = Moderator:in meinen Sites zuweisen
community-removeMySitesFromModerator = Moderator:in von meinen Sites entfernen
community-assignMySitesToMember = Mitglied meinen Sites zuweisen
community-removeMySitesFromMember = Mitglied von meinen Sites entfernen
community-stillHaveSiteModeratorPrivileges = Behält Site-Moderationsrechte für:
community-stillHaveMemberPrivileges = Behält Mitgliedsrechte für:
community-userNoLongerPermitted = Darf hier nicht mehr moderieren oder vorübergehend sperren:
community-memberNoLongerPermitted = Erhält hier keine Mitgliedsrechte mehr:
community-assignThisUser = Diese Nutzer:in zuweisen zu
community-assignYourSitesTo = Deine Sites <strong>{ $username }</strong> zuweisen
community-siteModeratorsArePermitted = Site-Moderator:innen dürfen auf den ihnen zugewiesenen Sites moderieren und vorübergehend sperren.
community-membersArePermitted = Mitglieder erhalten auf den ihnen zugewiesenen Sites ein Abzeichen.
community-removeSiteModeratorPermissions = Site-Moderationsrechte entziehen
community-removeMemberPermissions = Mitgliedsrechte entziehen

community-filter-optGroupAudience =
  .label = Publikum
community-filter-optGroupOrganization =
  .label = Organisation
community-filter-search = Suchen
community-filter-showMe = Anzeigen
community-filter-allRoles = Alle Rollen
community-filter-allStatuses = Alle Status

community-column-username = Nutzername
community-column-username-not-available = Nutzername nicht verfügbar
community-column-email-not-available = E-Mail nicht verfügbar
community-column-username-deleted = Gelöscht
community-column-email = E-Mail
community-column-memberSince = Mitglied seit
community-column-role = Rolle
community-column-status = Status

community-role-popover =
  .description = Dropdown zum Ändern der Rolle
community-siteRoleActions-popover =
  .description = Dropdown zum Zuweisen oder Entziehen von Site-Rechten
community-userStatus-popover =
  .description = Dropdown zum Ändern des Nutzerstatus

community-userStatus-manageBan = Sperre verwalten
community-userStatus-suspendUser = Vorübergehend sperren
community-userStatus-suspend = Vorübergehend sperren
community-userStatus-suspendEverywhere = Überall vorübergehend sperren
community-userStatus-removeSuspension = Vorübergehende Sperre aufheben
community-userStatus-removeUserSuspension = Vorübergehende Sperre aufheben
community-userStatus-unknown = Unbekannt
community-userStatus-changeButton =
  .aria-label = Nutzerstatus ändern
community-userStatus-premodUser = Immer vorab moderieren
community-userStatus-removePremod = Vorab-Moderation aufheben

community-banModal-allSites-title = <username></username> wirklich sperren?
community-banModal-banEmailDomain-title = E-Mail-Domain sperren
community-banModal-banEmailDomain = Alle Konten mit der Domain { $domain } sperren
community-banModal-banEmailDomain-callOut = Damit kann niemand mehr diese E-Mail-Domain zum Kommentieren nutzen
community-banModal-banEmailDomain-confirmationText = Zur Bestätigung „{ $text }“ eingeben
community-banModal-specificSites-title = Sperrstatus von <username></username> wirklich ändern?
community-banModal-noSites-title = Sperre von <username></username> wirklich aufheben?
community-banModal-allSites-consequence =
  Nach der Sperre kann diese Nutzer:in nicht mehr kommentieren,
  reagieren oder Kommentare melden.
community-banModal-noSites-consequence =
  Nach Aufhebung der Sperre kann diese Nutzer:in wieder kommentieren, reagieren und Kommentare melden.
community-banModal-specificSites-consequence =
  Damit legst du fest, auf welchen Sites die Nutzer:in kommentieren, reagieren und Kommentare melden kann.
community-banModal-cancel = Abbrechen
community-banModal-updateBan = Speichern
community-banModal-ban = Sperren
community-banModal-unban = Sperre aufheben
community-banModal-customize = E-Mail-Text zur Sperre anpassen
community-banModal-reject-existing = Alle Kommentare dieser Nutzer:in ablehnen
community-banModal-reject-existing-specificSites = Alle Kommentare auf diesen Sites ablehnen
community-banModal-reject-existing-singleSite = Alle Kommentare auf dieser Site ablehnen
community-banModal-noSites = Keine Sites
community-banModal-banFrom = Sperren für
community-banModal-allSites = Alle Sites
community-banModal-specificSites = Bestimmte Sites

community-suspendModal-areYouSure = <strong>{ $username }</strong> vorübergehend sperren?
community-suspendModal-consequence =
  Während der Sperre kann diese Nutzer:in nicht kommentieren,
  reagieren oder Kommentare melden.
community-suspendModal-duration-3600 = 1 Stunde
community-suspendModal-duration-10800 = 3 Stunden
community-suspendModal-duration-86400 = 24 Stunden
community-suspendModal-duration-604800 = 7 Tage
community-suspendModal-cancel = Abbrechen
community-suspendModal-suspendUser = Vorübergehend sperren
community-suspendModal-customize = E-Mail-Text zur Sperre anpassen
community-suspendModal-success =
  <strong>{ $username }</strong> ist für <strong>{ $duration }</strong> vorübergehend gesperrt
community-suspendModal-success-close = Schließen
community-suspendModal-selectDuration = Dauer der Sperre wählen

community-premodModal-areYouSure =
  Kommentare von <strong>{ $username }</strong> wirklich immer vorab moderieren?
community-premodModal-consequence =
  Alle Kommentare landen in der Queue „Wartend“, bis du diesen Status aufhebst.
community-premodModal-cancel = Abbrechen
community-premodModal-premodUser = Ja, immer vorab moderieren

community-siteRoleModal-assignSites =
  Sites für <strong>{ $username }</strong> zuweisen
community-siteRoleModal-assignSitesDescription-siteModerator =
  Site-Moderator:innen dürfen auf den ihnen zugewiesenen Sites moderieren und vorübergehend sperren.
community-siteRoleModal-cancel = Abbrechen
community-siteRoleModal-update = Aktualisieren
community-siteRoleModal-selectSites-siteModerator = Sites zum Moderieren auswählen
community-siteRoleModal-selectSites-member = Sites für die Mitgliedschaft auswählen
community-siteRoleModal-noSites = Keine Sites

community-invite-inviteMember = Mitglieder in deine Organisation einladen
community-invite-emailAddressLabel = E-Mail-Adresse:
community-invite-inviteMore = Weitere einladen
community-invite-inviteAsLabel = Einladen als:
community-invite-sendInvitations = Einladungen senden
community-invite-role-staff =
  <strong>Rolle Redaktion:</strong> Erhält das Abzeichen „Redaktion“,
  Kommentare werden automatisch freigegeben. Darf nicht moderieren
  und keine Einstellungen von { -product-name } ändern.
community-invite-role-moderator =
  <strong>Rolle Moderator:in:</strong> Erhält das Abzeichen
  „Redaktion“, Kommentare werden automatisch
  freigegeben. Volle Moderationsrechte (Freigeben,
  Ablehnen und Hervorheben). Darf einzelne Artikel
  konfigurieren, aber keine Einstellungen für die ganze Site.
community-invite-role-admin =
  <strong>Rolle Admin:</strong> Erhält das Abzeichen „Redaktion“,
  Kommentare werden automatisch freigegeben. Volle
  Moderationsrechte (Freigeben, Ablehnen und Hervorheben).
  Darf einzelne Artikel und die ganze Site
  konfigurieren.
community-invite-invitationsSent = Deine Einladungen wurden gesendet!
community-invite-close = Schließen
community-invite-invite = Einladen

community-warnModal-success =
  <strong>{ $username }</strong> wurde verwarnt.
community-warnModal-success-close = OK
community-warnModal-areYouSure = <strong>{ $username }</strong> verwarnen?
community-warnModal-consequence = Eine Verwarnung kann das Verhalten verbessern, ohne dass du sperren musst. Die Nutzer:in muss die Verwarnung bestätigen, bevor sie weiter kommentieren kann.
community-warnModal-message-label = Nachricht
community-warnModal-message-required = Pflichtfeld
community-warnModal-message-description = Erkläre der Nutzer:in, was sie an ihrem Verhalten ändern soll.
community-warnModal-cancel = Abbrechen
community-warnModal-warnUser = Verwarnen
community-userStatus-warn = Verwarnen
community-userStatus-warnEverywhere = Überall verwarnen
community-userStatus-message = Nachricht

community-modMessageModal-success = <strong>{ $username }</strong> hat eine Nachricht erhalten.
community-modMessageModal-success-close = OK
community-modMessageModal-areYouSure = Nachricht an <strong>{ $username }</strong>?
community-modMessageModal-consequence = Sende eine Nachricht, die nur diese Nutzer:in sieht.
community-modMessageModal-message-label = Nachricht
community-modMessageModal-message-required = Pflichtfeld
community-modMessageModal-cancel = Abbrechen
community-modMessageModal-messageUser = Nachricht senden

## Artikel

stories-emptyMessage = Derzeit gibt es keine veröffentlichten Artikel.
stories-noMatchMessage = Keine Artikel zu deiner Suche gefunden.
stories-filter-searchField =
  .placeholder = Nach Titel oder Autor:in suchen …
  .aria-label = Nach Titel oder Autor:in suchen
stories-filter-searchButton =
  .aria-label = Suchen
stories-filter-statusSelectField =
  .aria-label = Nach Status suchen
stories-changeStatusButton =
  .aria-label = Status ändern
stories-filter-search = Suchen
stories-filter-showMe = Anzeigen
stories-filter-allStories = Alle Artikel
stories-filter-openStories = Offene Artikel
stories-filter-closedStories = Geschlossene Artikel

stories-column-title = Titel
stories-column-author = Autor:in
stories-column-publishDate = Veröffentlicht
stories-column-status = Status
stories-column-clickToModerate = Auf den Titel klicken, um den Artikel zu moderieren
stories-column-reportedCount = Gemeldet
stories-column-pendingCount = Wartend
stories-column-publishedCount = Veröffentlicht

stories-status-popover =
  .description = Dropdown zum Ändern des Artikelstatus

storyInfoDrawer-rescrapeTriggered = Ausgelöst
storyInfoDrawer-triggerRescrape = Metadaten neu einlesen
storyInfoDrawer-title = Artikeldetails
storyInfoDrawer-titleNotAvailable = Artikeltitel nicht verfügbar
storyInfoDrawer-authorNotAvailable = Autor:in nicht verfügbar
storyInfoDrawer-publishDateNotAvailable = Veröffentlichungsdatum nicht verfügbar
storyInfoDrawer-scrapedMetaData = Eingelesene Metadaten
storyInfoDrawer-configure = Konfigurieren
storyInfoDrawer-storyStatus-open = Offen
storyInfoDrawer-storyStatus-closed = Geschlossen
storyInfoDrawer-moderateStory = Moderieren
storyInfoDrawerSettings-premodLinksEnable = Kommentare mit Links vorab moderieren
storyInfoDrawerSettings-premodCommentsEnable = Alle Kommentare vorab moderieren
storyInfoDrawerSettings-moderation = Moderation
storyInfoDrawerSettings-moderationMode-pre = Vorab
storyInfoDrawerSettings-moderationMode-post = Nachträglich
storyInfoDrawerSettings-update = Aktualisieren
storyInfoDrawer-storyStatus-archiving = Wird archiviert
storyInfoDrawer-storyStatus-archived = Archiviert
storyInfoDrawer-cacheStory-recache = Cache erneuern
storyInfoDrawer-cacheStory-recaching = Cache wird erneuert
storyInfoDrawer-cacheStory-cached = Im Cache
storyInfoDrawer-cacheStory-uncacheStory = Aus dem Cache entfernen
storyInfoDrawer-cacheStory-uncaching = Wird aus dem Cache entfernt

## Nutzerstatus-Details

userDetails-banned-on = <strong>Gesperrt am</strong> { $timestamp }
userDetails-banned-by = <strong>von</strong> { $username }
userDetails-suspended-by = <strong>Vorübergehend gesperrt von</strong> { $username }
userDetails-suspension-start = <strong>Beginn:</strong> { $timestamp }
userDetails-warned-on = <strong>Verwarnt am</strong> { $timestamp }
userDetails-warned-by = <strong>von</strong> { $username }
userDetails-warned-explanation = Die Nutzer:in hat die Verwarnung noch nicht bestätigt.

commentAuthor-status-banned = Gesperrt
commentAuthor-status-premod = Vorab-Moderation
commentAuthor-status-suspended = Vorübergehend gesperrt

## Tastenkürzel

hotkeysModal-title = Tastenkürzel
hotkeysModal-navigation-shortcuts = Navigation
hotkeysModal-shortcuts-next = Nächster Kommentar
hotkeysModal-shortcuts-prev = Vorheriger Kommentar
hotkeysModal-shortcuts-search = Suche öffnen
hotkeysModal-shortcuts-jump = Zu bestimmter Queue springen
hotkeysModal-shortcuts-switch = Queue wechseln
hotkeysModal-shortcuts-toggle = Hilfe zu Tastenkürzeln ein-/ausblenden
hotkeysModal-moderation-decisions = Moderationsentscheidungen
hotkeysModal-shortcuts-approve = Freigeben
hotkeysModal-shortcuts-reject = Ablehnen
hotkeysModal-shortcuts-ban = Verfasser:in sperren
hotkeysModal-shortcuts-zen = Einzelansicht ein-/ausschalten

## Unterhaltung

conversation-modal-conversationOn = Unterhaltung zu:
conversation-modal-moderateStory = Artikel moderieren
conversation-modal-showMoreParents = Mehr von dieser Unterhaltung anzeigen
conversation-modal-showReplies = Antworten anzeigen
conversation-modal-commentNotFound = Kommentar nicht gefunden.
conversation-modal-showMoreReplies = Weitere Antworten anzeigen
conversation-modal-header-title = Unterhaltung zu:
conversation-modal-header-moderate-link = Artikel moderieren
