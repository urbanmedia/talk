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
narraltiv-recommendations-title = Empfehlung
narraltiv-recommendations-reject = Ablehnung empfohlen
narraltiv-recommendations-rejectShort = Ablehnen
narraltiv-recommendations-releaseShort = Freigeben
narraltiv-recommendations-release = Freigabe empfohlen
queue-sortMenu-newest = Neueste zuerst
queue-sortMenu-oldest = Älteste zuerst
narraltiv-sortMenu-confidenceDesc = Höchste % zuerst
narraltiv-sortMenu-confidenceAsc = Niedrigste % zuerst
narraltiv-labels-categories = Merkmale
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
