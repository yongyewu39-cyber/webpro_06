## Apex Legendsの武器参照システム

```mermaid
%%{init: {"htmlLabels": false, "flowchart": {"wrappingWidth": 350}}}%%
flowchart LR
    A["一覧<br/>/weapon"]
    B["詳細表示<br/>/weapon/:number"]
    C["編集<br/>/weapon/edit/:number"]
    D["更新処理<br/>post /weapon/update/:number"]
    E["新規登録<br/>/weapon/create"]
    F["新規登録処理<br/>post /weapon"]
    G["削除処理<br/>/weapon/delete/:number"]
    H["武器種別切り替え<br/>/weapon?category={category}"]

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
    H --> B
    B --> H
```