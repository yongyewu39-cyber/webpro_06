## Minecraftのレシピ参照システム

```mermaid
%%{init: {"htmlLabels": false, "flowchart": {"wrappingWidth": 350}}}%%
flowchart LR
    A["一覧<br/>/recipe"]
    B["詳細・レシピ表示<br/>/recipe/:number"]
    C["編集<br/>/recipe/edit/:number"]
    D["更新処理<br/>post /recipe/update/:number"]
    E["新規登録<br/>/recipe/create"]
    F["新規登録処理<br/>post /recipe"]
    G["削除処理<br/>/recipe/delete/:number"]
    H["アイテム検索・検索結果表示<br/>/recipe/search?keyword={keyword}"]

    A --> B
    B --> A
    B --> C
    C --> D
    C --> A
    D --> A

    A --> E
    E --> F
    F --> A

    B --> G
    G --> A

    A --> H
    H --> A
    H -->|アイテム名をクリック| B
    B -->|検索結果に戻る| H
```