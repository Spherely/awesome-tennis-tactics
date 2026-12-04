// Complete native Japanese, Spanish, and Korean coaching details for all 12 featured tactics.

export const FEATURED_FULL_LOCALES = {
  "serve-volley": {
    ja: {
      whenToUse: ["相手のリターン立ち位置がベースラインよりかなり後ろで、サーブ後に前方のスペースが大きく空いているとき。"],
      cautions: ["これはポジショニングの戦術モデルです。実際にネットへ詰める安全度はサーブの質と返球次第です。"],
      steps: [
        { shot: 1, title: "サーブ＆前進", description: "対角へ正確なサーブを打ち、赤がベースライン後方4〜5mで構える間に、青がサービスライン方向へ素早く前進します。" },
        { shot: 2, title: "リターンを受け止める", description: "リターンが青のミドル付近へ返り、青がボレー体制を整える一方、赤は中央へ戻ろうとします。" },
        { shot: 3, title: "ショートアングル・ボレー", description: "逆サイドの浅い角度へボレーを落とし、深く下がった赤に長い斜め走りを強います。" },
      ],
    },
    es: {
      whenToUse: ["El rival se coloca muy retrasado al resto, dejando mucho espacio libre hacia adelante tras tu saque."],
      cautions: ["Es un modelo posicional; la calidad del saque y el resto real determinan si subir a la red es seguro."],
      steps: [
        { shot: 1, title: "Saquear y Avanzar", description: "Saque diagonal legal mientras el Rojo resta a 4–5m detrás de la línea de fondo; el Azul avanza hacia la línea de saque." },
        { shot: 2, title: "Absorber el Resto", description: "El resto vuelve al centro del Azul, que ajusta los pies para la volea mientras el Rojo intenta recuperar el centro." },
        { shot: 3, title: "Volea en Ángulo Corto", description: "Volea angular al cuadro opuesto, obligando al Rojo a esprintar en diagonal desde muy atrás." },
      ],
    },
    ko: {
      whenToUse: ["상대가 베이스라인 뒤로 지나치게 물러서 리턴해 서브 직후 앞공간이 넓게 비어 있을 때."],
      cautions: ["포지셔닝 모델이므로 실제 네트 대시 여부는 서브 구질과 상대 리턴의 질에 따라 판단해야 합니다."],
      steps: [
        { shot: 1, title: "서브 후 전진", description: "대각선 서브를 넣고 레드가 베이스라인 뒤 4~5m에서 리턴하는 동안 블루가 서비스라인 쪽으로 빠르게 전진합니다." },
        { shot: 2, title: "첫 리턴 처리", description: "리턴이 블루의 중앙 쪽으로 오면 블루는 발리 스텝을 맞추고 레드는 중앙 복귀를 시도합니다." },
        { shot: 3, title: "짧은 각도 발리", description: "반대편 앞코트로 짧은 각도의 발리를 찔러 깊게 물러난 레드에게 긴 대각선 스프린트를 강요합니다." },
      ],
    },
  },
  alcaraz: {
    ja: {
      whenToUse: [
        "連続した深いボールで相手をベースライン後方に押し込み、前衛側コートが空いたとき。",
        "バランスを保って打球でき、ドロップ後も次の返球を十分にカバーできるとき。",
      ],
      cautions: [
        "まず深さでスペースを作ってから使い、体勢が崩れた状態では無理にドロップを打たないでください。",
        "盲目的に前へ詰めるのではなく、相手の実際の返球を見て次のポジショニングを決めます。",
      ],
      steps: [
        { shot: 1, title: "バック側へ重い深球", description: "深いトップスピンをバックハンド側ベースライン付近へ送り、赤を後ろに下げつつ青は中央へリカバリー。" },
        { shot: 2, title: "相手の返球", description: "青のミドル付近へボールが戻り、青はバランスを整え、赤も中央復帰を試みます。" },
        { shot: 3, title: "2本目の深い押し込み", description: "さらにライン際へ深い一撃を送り、赤を後退させながら青がベースライン内へ入ります。" },
        { shot: 4, title: "防戦一方の返球", description: "赤がベースライン遠く後ろから苦し紛れに返し、前方のコートが無防備になります。" },
        { shot: 5, title: "同モーションのドロップショット", description: "同じテイクバックから逆サイド前方にドロップを落とし、赤に長い斜めダッシュを強います。" },
      ],
    },
    es: {
      whenToUse: [
        "Las bolas profundas repetidas empujan al rival detrás de la línea de fondo, abriendo la zona delantera.",
        "Llegas equilibrado a la bola y puedes cubrir la siguiente respuesta tras tirar la dejada.",
      ],
      cautions: [
        "Gana espacio con profundidad primero; nunca fuerces una dejada apurado o sin equilibrio.",
        "Ajusta tu siguiente posición según la respuesta real del rival en lugar de correr sin leer la jugada.",
      ],
      steps: [
        { shot: 1, title: "Profundidad Pesada al Revés", description: "Liftado profundo al revés; el Rojo retrocede detrás de la línea y el Azul recupera el centro." },
        { shot: 2, title: "Respuesta del Rival", description: "La bola regresa al centro del Azul, que prepara equilibrado mientras el Rojo vuelve al medio." },
        { shot: 3, title: "Segundo Empuje Profundo", description: "Una segunda bola cae aún más cerca de la línea de fondo, echando atrás al Rojo y adelantando al Azul." },
        { shot: 4, title: "Resto Defensivo", description: "El Rojo devuelve desde muy atrás de la línea, dejando descubierta la parte delantera." },
        { shot: 5, title: "Dejada Disfrazada", description: "Con la misma preparación, el Azul suelta una dejada al lado libre obligando al Rojo a un largo sprint." },
      ],
    },
    ko: {
      whenToUse: [
        "연속된 깊은 스트로크로 상대를 베이스라인 뒤로 밀어내 앞공간이 열렸을 때.",
        "균형 잡힌 자세로 공을 맞이해 드롭샷 이후 다음 공까지 커버할 여유가 있을 때.",
      ],
      cautions: [
        "반드시 깊은 공으로 먼저 공간을 만든 뒤 구사하며, 밀리거나 중심이 무너진 상태에서는 드롭샷을 피하세요.",
        "무작정 전진하지 말고 상대의 실제 리턴 궤적을 보고 후속 위치를 조절하세요.",
      ],
      steps: [
        { shot: 1, title: "백핸드 쪽 깊은 압박", description: "깊은 톱스핀이 백핸드 베이스라인 근처에 떨어지며 레드는 뒤로 물러나고 블루는 중앙을 잡습니다." },
        { shot: 2, title: "상대 리턴", description: "공이 블루 중앙으로 오자 블루는 균형을 유지해 다음 샷을 준비합니다." },
        { shot: 3, title: "두 번째 깊은 푸시", description: "라인 가까이 더 깊게 밀어 넣어 레드를 더 뒤로 쫓고 블루는 코트 안으로 진입합니다." },
        { shot: 4, title: "수비적 리턴", description: "레드가 베이스라인 한참 뒤에서 넘기면서 앞 코트가 텅 비게 됩니다." },
        { shot: 5, title: "모션 속인 드롭샷", description: "같은 준비 동작에서 반대편 앞공간에 드롭샷을 떨어뜨려 레드의 긴 대각선 질주를 유도합니다." },
      ],
    },
  },
  nadal: {
    ja: {
      whenToUse: [
        "回り込みフォアハンド（逆クロス）を打つ時間があり、片側へ連続して圧力をかけられるとき。",
        "相手の戻りがバックハンド角へ偏り、逆のサイドラインが空いたとき。",
      ],
      cautions: [
        "バック側へ回り込むと自身のフォア側が大きく空きます。打球の質を見極めて素早く戻りましょう。",
        "ストレート展開はバランスの良い球を選び、ライン際のマージンを残します。",
      ],
      steps: [
        { shot: 1, title: "回り込み逆クロス", description: "青が左へ回り込んで逆クロスを打ち、赤をバックハンド角へ引き出します。" },
        { shot: 2, title: "相手の返球", description: "ボールがミドルへ返り、赤は中央へリカバリーを試みます。" },
        { shot: 3, title: "同サイドへの連続加圧", description: "重い逆クロスをもう一度送り、戻りかけた赤を再び同じコーナーへ釘付けにします。" },
        { shot: 4, title: "相手の返球", description: "赤は再び外へ振られ、中央のポジションを奪い返せません。" },
        { shot: 5, title: "立ち位置を完全固定", description: "3本目も同じ角へ送り、赤の構えをさらに外側へ固定します。" },
        { shot: 6, title: "遅れた不完全リカバリー", description: "赤は中央へ半歩しか戻れず、依然としてバック側へ寄ったままになります。" },
        { shot: 7, title: "インサイドイン（ストレート）決定打", description: "青が空いた左サイドのストレートへ鋭く加速し、赤にベースライン横断ダッシュを強います。" },
      ],
    },
    es: {
      whenToUse: [
        "La bola entrante te da tiempo para invertirte de derecha (inside-out) y castigar un solo lado.",
        "La recuperación del rival queda claramente cargada hacia su revés, abriendo el pasillo paralelo.",
      ],
      cautions: [
        "Invertirse deja abierto tu propio lado derecho: valora la calidad de tu golpe y recupera rápido.",
        "Elige una bola equilibrada para el cambio al paralelo y deja margen respecto a las líneas.",
      ],
      steps: [
        { shot: 1, title: "Derecha Invertida Cruzada", description: "El Azul se mueve a la izquierda para golpear inside-out cruzado y abrir al Rojo." },
        { shot: 2, title: "Respuesta del Rival", description: "La bola vuelve hacia el medio y el Rojo intenta recuperar el centro." },
        { shot: 3, title: "Repetir Presión a la Esquina", description: "Otra derecha invertida pesada obliga al Rojo a volver corriendo al mismo rincón." },
        { shot: 4, title: "Respuesta del Rival", description: "El Rojo vuelve a ser estirado y no logra retomar el centro de la pista." },
        { shot: 5, title: "Fijar la Posición", description: "Una tercera bola al mismo ángulo fija al Rojo aún más descentrado." },
        { shot: 6, title: "Recuperación Tardía y Parcial", description: "El Rojo solo da medio paso hacia el centro, aún volcado sobre el revés." },
        { shot: 7, title: "Ataque Inside-In al Paralelo", description: "El Azul acelera al pasillo izquierdo libre, obligando al Rojo a cruzar toda la línea." },
      ],
    },
    ko: {
      whenToUse: [
        "돌아서서 인사이드아웃 포핸드를 칠 시간이 있어 한쪽 코스를 집중 압박할 수 있을 때.",
        "상대의 리커버리가 백핸드 코너 쪽으로 쏠려 반대편 직선 라인이 열렸을 때.",
      ],
      cautions: [
        "백핸드 쪽으로 돌아서면 자신의 넓은 포핸드 공간이 비므로 타구 후 빠르게 중앙으로 복귀해야 합니다.",
        "다운더라인 전환은 중심이 안정된 공으로 시도하고 사이드라인 여유를 두세요.",
      ],
      steps: [
        { shot: 1, title: "돌아서서 인사이드아웃", description: "블루가 왼쪽으로 돌아 인사이드아웃 포핸드를 쳐 레드를 백핸드 코너로 끌어냅니다." },
        { shot: 2, title: "상대 리턴", description: "공이 중앙으로 돌아오며 레드는 코트 중앙 복귀를 시도합니다." },
        { shot: 3, title: "같은 코너 반복 압박", description: "무거운 인사이드아웃 포핸드를 한 번 더 구사해 레드를 같은 코너로 되돌립니다." },
        { shot: 4, title: "상대 리턴", description: "레드가 다시 밀리며 중앙 자리를 되찾기 어려워집니다." },
        { shot: 5, title: "포지션 고정", description: "세 번째 공까지 같은 코너를 노려 레드의 스탠스를 바깥쪽에 묶습니다." },
        { shot: 6, title: "늦은 반쪽 리커버리", description: "레드가 중앙 쪽으로 반 걸음만 움직이며 백핸드 쪽 치우침이 남습니다." },
        { shot: 7, title: "인사이드인 다운더라인 마무리", description: "블루가 비어 있는 왼쪽 직선으로 강하게 찔러 레드가 코트 끝까지 뛰게 만듭니다." },
      ],
    },
  },
  djokovic: {
    ja: {
      whenToUse: [
        "バックハンドクロスを安定して同じ深さ・コースに打ち続けられるとき。",
        "相手が毎球の直後に中央へ早く戻り始め、ストレートが空く兆候が見えたとき。",
      ],
      cautions: [
        "コース変更には確かなバランス、前でのクリーンな打点、ネットとサイドラインの余裕が必要です。",
        "決まった球数にこだわらず、相手の実際の動き出しを見てタイミングを選びます。",
      ],
      steps: [
        { shot: 1, title: "深いバックハンドクロス", description: "青が安定した深いバッククロスを打ち、中央方向へ一歩戻ります。" },
        { shot: 2, title: "相手の返球", description: "赤がクロスへ返球し、通常のセンターリカバリーを始めます。" },
        { shot: 3, title: "同方向・同テンポの反復", description: "同じコースとリズムを続け、双方とも予測可能なクロスラリーに入ります。" },
        { shot: 4, title: "相手の返球", description: "赤はインパクト後、無意識に中央方向へ戻る癖を続けます。" },
        { shot: 5, title: "予測を固定する3球目", description: "3本目のクロスにより、赤は「次も斜めに来る」と強く思い込みます。" },
        { shot: 6, title: "早いリカバリーの癖", description: "赤が中央へ早めにステップし、バック側のストレートが大きく空きます。" },
        { shot: 7, title: "バックハンド・ダウンザライン", description: "同じ構えから青がストレートへ鋭く切り替え、逆を突かれた赤の足を止めます。" },
      ],
    },
    es: {
      whenToUse: [
        "Tu revés cruzado es lo bastante sólido como para mantener la bola profunda en la misma zona.",
        "Detectas que el rival se anticipa volviendo al centro demasiado pronto tras cada golpe.",
      ],
      cautions: [
        "Cambiar de dirección exige buen equilibrio, impacto delante y margen seguro sobre red y línea.",
        "Lee el movimiento real del oponente en lugar de forzar el cambio tras un número fijo de golpes.",
      ],
      steps: [
        { shot: 1, title: "Revés Cruzado Profundo", description: "El Azul establece un revés cruzado profundo estable y recupera un paso hacia el centro." },
        { shot: 2, title: "Respuesta del Rival", description: "El Rojo responde cruzado e inicia su recuperación habitual hacia el medio." },
        { shot: 3, title: "Repetir el Cruzado", description: "La misma dirección y ritmo fijan un intercambio diagonal predecible." },
        { shot: 4, title: "Respuesta del Rival", description: "El Rojo sigue recuperando automáticamente hacia el centro tras golpear." },
        { shot: 5, title: "Fijar la Expectativa", description: "Un tercer cruzado refuerza el hábito del Rojo de anticipar otra bola diagonal." },
        { shot: 6, title: "Señal de Recuperación Prematura", description: "El Rojo adelanta un paso al centro, dejando libre el pasillo paralelo de revés." },
        { shot: 7, title: "Ataque Paralelo de Revés", description: "Con idéntica preparación, el Azul redirige limpio al paralelo y clava al Rojo a contrapié." },
      ],
    },
    ko: {
      whenToUse: [
        "백핸드 크로스 랠리를 같은 깊은 구역에 꾸준히 보낼 수 있는 안정감이 있을 때.",
        "상대가 타구 직후마다 미리 중앙으로 움직이며 직선 코스를 비우는 습관이 보일 때.",
      ],
      cautions: [
        "방향 전환에는 탄탄한 균형, 앞쪽 임팩트, 네트/라인 여유가 반드시 필요합니다.",
        "정해진 샷 횟수에 집착하지 말고 상대의 실제 리커버리 출발을 보고 전환하세요.",
      ],
      steps: [
        { shot: 1, title: "깊은 백핸드 크로스", description: "블루가 안정적인 깊은 백핸드 크로스를 보내고 중앙으로 한 발 복귀합니다." },
        { shot: 2, title: "상대 리턴", description: "레드가 크로스로 받아치며 일반적인 중앙 복귀를 시작합니다." },
        { shot: 3, title: "크로스 리듬 반복", description: "같은 방향과 템포를 반복해 예측 가능한 대각선 랠리를 굳힙니다." },
        { shot: 4, title: "상대 리턴", description: "레드는 타구 후 관성적으로 중앙 복귀 동작을 이어갑니다." },
        { shot: 5, title: "기대감 고정", description: "세 번째 크로스가 들어가며 레드는 다음 공도 대각선일 것이라 확신합니다." },
        { shot: 6, title: "이른 복귀 신호", description: "레드가 중앙으로 한 발 먼저 움직여 백핸드 직선 통로가 열립니다." },
        { shot: 7, title: "백핸드 다운더라인 공격", description: "동일한 준비 동작에서 직선으로 날카롭게 꺾어 상대의 역동작을 유도합니다." },
      ],
    },
  },
  "wide-poach": {
    ja: {
      whenToUse: ["リターナーがクロスリターンを好み、ワイドサーブで確実にコート外へ引き出せるとき。"],
      cautions: ["前衛がポーチに出たら、サーバーは必ず空いたストレートアレーをカバーするため横移動してください。"],
      steps: [
        { shot: 1, title: "ワイドサーブ", description: "Aがサービスボックス外角へサーブを打ち、前衛Cがリターナーのインパクトを見極めます。" },
        { shot: 2, title: "Cが斜めにポーチ", description: "Cがセンターを横切ってポーチに出る同時に、AはCが空けた左側アレーへスライドしてカバーします。" },
        { shot: 3, title: "オープン前場へのアングルボレー", description: "リターナーがまだ後方に残る間に、Cが逆の浅い角度へボレーを決め、Aが後方を守ります。" },
      ],
    },
    es: {
      whenToUse: ["El restador prefiere el resto cruzado y tu saque abierto logra sacarlo fuera de pista."],
      cautions: ["En cuanto el compañero cruza, el sacador debe deslizarse para cubrir el pasillo paralelo libre."],
      steps: [
        { shot: 1, title: "Saque Abierto", description: "A saca abierto al cuadro diagonal mientras C en la red lee el impacto del restador." },
        { shot: 2, title: "C Corta en Diagonal", description: "C cruza el centro y A se desplaza lateralmente para cubrir la línea izquierda dejada por C." },
        { shot: 3, title: "Volea Angular al Hueco Delantero", description: "Con el restador aún lejos atrás, C volea al ángulo corto libre mientras A protege detrás." },
      ],
    },
    ko: {
      whenToUse: ["리터너가 크로스 리턴을 선호하고 와이드 서브로 상대를 코트 밖으로 끌어낼 수 있을 때."],
      cautions: ["네트 파트너가 포치로 움직이면 서버는 반드시 비워진 직선 알리 쪽으로 슬라이드해 커버해야 합니다."],
      steps: [
        { shot: 1, title: "와이드 서브", description: "A가 서비스 박스 바깥쪽으로 서브를 넣고 네트 파트너 C가 리터너의 임팩트를 주시합니다." },
        { shot: 2, title: "C의 대각선 포치", description: "C가 중앙을 가로질러 포치하는 동안 A는 옆으로 이동해 C가 비운 왼쪽 직선을 커버합니다." },
        { shot: 3, title: "오픈 앞코트 앵글 발리", description: "리터너가 아직 뒤쪽에 묶여 있는 틈에 C가 짧은 각도로 발리를 마무리합니다." },
      ],
    },
  },
  "body-poach": {
    ja: {
      whenToUse: ["相手リターナーのテイクバックが大きく、ボディサーブでスイングが詰まりやすいとき。"],
      cautions: ["甘くて浅いボディサーブは強打を招きます。前衛はインパクトまで動かず気配を消しましょう。"],
      steps: [
        { shot: 1, title: "ボディサーブ", description: "Aがリターナーの腰・身体正面へサーブを打ち、Cはネットで低く構えて待機します。" },
        { shot: 2, title: "ミドルボレーで迎撃", description: "Cが左側から踏み込んで詰まった中央返球をカットし、Aは早まってスイッチせず右側を守ります。" },
        { shot: 3, title: "オープンへ打ち込みリセット", description: "Cがリターナー前方のスペースへボレーを決め、左へ戻りながらAが前進して陣形を整えます。" },
      ],
    },
    es: {
      whenToUse: ["El restador prepara muy amplio el golpe y sufre cuando el saque va directo al cuerpo."],
      cautions: ["Un saque corto y flojo al cuerpo invita a atacar; el de la red debe quedar quieto hasta el impacto."],
      steps: [
        { shot: 1, title: "Saque al Cuerpo", description: "A saca directo al cuerpo del restador mientras C espera bajo y equilibrado en la red." },
        { shot: 2, title: "Interceptar en el Centro", description: "C cierra desde la izquierda la bola encogida al centro mientras A aguanta su lado derecho sin cambiar antes." },
        { shot: 3, title: "Definir al Espacio Abierto", description: "C volea al hueco frente al restador y vuelve a izquierda mientras A acompaña hacia adelante." },
      ],
    },
    ko: {
      whenToUse: ["리터너의 테이크백이 커서 몸쪽 서브에 스윙이 쉽게 막힐 때."],
      cautions: ["짧고 약한 바디 서브는 역공을 당하기 쉽습니다. 전위는 임팩트 순간까지 움직이지 말아야 합니다."],
      steps: [
        { shot: 1, title: "바디 서브", description: "A가 리터너의 몸쪽을 향해 서브를 넣고 C는 네트 앞에서 낮은 자세로 균형을 잡습니다." },
        { shot: 2, title: "중앙 발리 차단", description: "C가 왼쪽에서 들어와 막힌 중앙 리턴을 끊어내고 A는 먼저 교차하지 않고 오른쪽을 지킵니다." },
        { shot: 3, title: "오픈 공간 마무리", description: "C가 리터너 앞쪽 빈 공간으로 발리를 보내고 왼쪽으로 재정비하며 A가 전진합니다." },
      ],
    },
  },
  "i-formation": {
    ja: {
      whenToUse: ["通常のダブルス陣形に相手が慣れてしまい、事前にパートナーと動く方向をサインで共有できるとき。"],
      cautions: ["前衛はサーブ軌道を妨げないよう低くかがみ、2人が同じサイドへ動かないよう必ず事前合意します。"],
      steps: [
        { shot: 1, title: "低く構えた味方越しにセンターサーブ", description: "Cがセンター付近に低くしゃがみサーブ軌道を避けるなか、Aが対角へサーブします。" },
        { shot: 2, title: "事前サイン通りの左側カバー", description: "Cが左へ動いて左半面を担当し、Aは右側と後方をカバーします。" },
        { shot: 3, title: "ショートアングル・フィニッシュ", description: "左レーンを守ったままCが浅いオープンアングルへボレーを打ち、Aも横間隔を保ちます。" },
      ],
    },
    es: {
      whenToUse: ["El restador está demasiado cómodo ante la posición estándar y podéis pactar señales antes de sacar."],
      cautions: ["El jugador de red debe agacharse bajo la trayectoria del saque y nunca cubrir ambos el mismo lado."],
      steps: [
        { shot: 1, title: "Saque al Centro sobre Compañero Agachado", description: "C se agacha bajo en el medio fuera de la línea de saque mientras A saca diagonal." },
        { shot: 2, title: "Cobertura Izquierda Pactada", description: "C rompe hacia la izquierda para tomar ese lado y A cubre el pasillo derecho y el fondo." },
        { shot: 3, title: "Definición en Ángulo Corto", description: "Manteniendo su lado izquierdo, C volea al ángulo corto libre mientras A guarda distancia lateral." },
      ],
    },
    ko: {
      whenToUse: ["상대가 일반적인 복식 포메이션에 너무 익숙해져 사전 사인으로 움직임을 맞출 수 있을 때."],
      cautions: ["네트 파트너는 서브 궤적 아래로 낮게 웅크려야 하며 두 사람이 같은 방향을 커버해서는 안 됩니다."],
      steps: [
        { shot: 1, title: "낮은 파트너 위로 중앙 서브", description: "C가 서브 경로를 피해 중앙에 낮게 웅크린 상태에서 A가 대각선 서브를 넣습니다." },
        { shot: 2, title: "사전 약속된 왼쪽 커버", description: "C가 왼쪽으로 움직여 왼쪽 반 코트를 맡고 A는 오른쪽과 후방을 커버합니다." },
        { shot: 3, title: "짧은 각도 마무리 발리", description: "왼쪽 레인을 지킨 C가 열린 짧은 각도로 발리를 찌르고 A는 좌우 간격을 유지합니다." },
      ],
    },
  },
  australian: {
    ja: {
      whenToUse: ["相手がクロスリターンは安定している一方、ストレートへの配球を苦手としているとき。"],
      cautions: ["サーバーは打球後すぐ横へダッシュし、空いたストレートアレーを確実にカバーする必要があります。"],
      steps: [
        { shot: 1, title: "同サイドからサーブ", description: "CがサーバーAと同じサイドに立ち、Aは打球直後に左サイドへ素早く移動します。" },
        { shot: 2, title: "強制したストレートリターンを拾う", description: "Aが左側へ打たれたストレートリターンを受け止め、Cはセンター方向へ絞ります。" },
        { shot: 3, title: "クロスで相手前衛Dを試す", description: "Aが前衛D方向へクロスを送球し、Cは右側で次の返球に備えます。" },
        { shot: 4, title: "ネットボレーの応酬へ備える", description: "DがA側へボレーを返球し、双方が次のラリーに向けてポジションを調整します。" },
      ],
    },
    es: {
      whenToUse: ["El rival resta muy seguro en cruzado pero sufre al tener que dirigir el golpe por el paralelo."],
      cautions: ["El sacador debe esprintar de inmediato hacia el lado opuesto para tapar el pasillo paralelo descubierto."],
      steps: [
        { shot: 1, title: "Inicio en el Mismo Lado", description: "C arranca en el mismo lado que A; tras golpear, A se mueve inmediatamente a la izquierda." },
        { shot: 2, title: "Cubrir el Resto al Paralelo", description: "A intercepta a la izquierda el resto forzado al paralelo mientras C cierra hacia el centro." },
        { shot: 3, title: "Probar Cruzado sobre la Red Rival", description: "A envía una bola cruzada hacia D en la red mientras C queda preparado en la derecha." },
        { shot: 4, title: "Respuesta de Volea en Red", description: "D volea de vuelta hacia el lado de A, obligando a ambas parejas a reajustarse." },
      ],
    },
    ko: {
      whenToUse: ["상대의 크로스 리턴은 안정적이지만 직선(다운더라인) 리턴에는 부담을 느낄 때."],
      cautions: ["서버는 서브 임팩트 직후 곧바로 반대쪽으로 뛰어 비어 있는 직선 알리를 반드시 커버해야 합니다."],
      steps: [
        { shot: 1, title: "같은 편 포메이션 서브", description: "C가 서버 A와 같은 편에 서서 출발하고 A는 서브 직후 즉시 왼쪽으로 이동합니다." },
        { shot: 2, title: "유도된 직선 리턴 수비", description: "A가 왼쪽으로 들어오는 직선 리턴을 처리하고 C는 중앙 쪽으로 좁혀 들어갑니다." },
        { shot: 3, title: "네트 앞 D를 향한 크로스 시험", description: "A가 네트 앞 D 쪽으로 크로스 볼을 보내고 C는 오른쪽에서 다음 공을 대비합니다." },
        { shot: 4, title: "네트 발리 응수 대비", description: "D가 A 쪽으로 발리를 되돌리며 양 팀 모두 다음 랠리를 위해 위치를 재조정합니다." },
      ],
    },
  },
  "low-return": {
    ja: {
      whenToUse: ["サーブ＆ボレーヤーに対し、相手前衛がクロスコースをまだ封じ切れていないとき。"],
      cautions: ["クロスに返しても必ずローボレーになるわけではありません。前へ詰める前に相手の打点を見てスプリットステップを踏みましょう。"],
      steps: [
        { shot: 1, title: "前衛を避けてサーバーへ低く返す", description: "Aが相手前衛Dを避けて前進するサーバーBの足元へ返し、Cも左レーンを前へ詰めます。" },
        { shot: 2, title: "最初のボレーを受け止める", description: "Aが右側でBのボレーを処理し、Cはレーンを越えずに左側と中央を守ります。" },
        { shot: 3, title: "センターを打ち抜く", description: "相手2人が前にいる状況でAが2人の間へ力強く深く打ち、Cがオープン側をケアします。" },
      ],
    },
    es: {
      whenToUse: ["Ante un jugador de saque y volea cuando su compañero en la red no ha sellado el ángulo cruzado."],
      cautions: ["Un resto cruzado no garantiza una volea baja: observa el impacto del sacador y haz split-step antes de cerrar."],
      steps: [
        { shot: 1, title: "Cruzado Bajo hacia el Sacador", description: "A evita a D dirigiendo el resto al sacador B que sube, mientras C avanza por el pasillo izquierdo." },
        { shot: 2, title: "Absorber la Primera Volea", description: "A controla la volea de B por derecha mientras C protege izquierda y centro sin invadir carriles." },
        { shot: 3, title: "Pasar Firme por el Centro", description: "Con ambos rivales en la red, A pasa profundo entre los dos mientras C cubre el lado libre." },
      ],
    },
    ko: {
      whenToUse: ["서브 앤 발리어를 상대로 상대 전위가 크로스 리턴 코스를 완전히 막지 못했을 때."],
      cautions: ["크로스 리턴이 항상 낮은 발리를 보장하진 않으므로 전진 전 서버의 임팩트를 보고 스플릿 스텝을 맞추세요."],
      steps: [
        { shot: 1, title: "서버 발밑으로 낮은 크로스", description: "A가 네트 앞 D를 피해 들어오는 서버 B 쪽으로 낮게 리턴하고 C는 왼쪽 레인을 따라 전진합니다." },
        { shot: 2, title: "첫 발리 받아내기", description: "A가 오른쪽에서 B의 리턴을 처리하고 C는 레인을 넘지 않은 채 왼쪽과 중앙을 지킵니다." },
        { shot: 3, title: "중앙 돌파 드라이브", description: "두 상대가 모두 전진해 있는 틈을 타 A가 두 선수 사이 깊숙이 공을 보냅니다." },
      ],
    },
  },
  "return-lob": {
    ja: {
      whenToUse: ["相手前衛がネット際まで極端に詰めており、頭上に高いロブの空間があるとき。"],
      cautions: ["浅い・低いロブはスマッシュの餌食になります。相手前衛の頭を確実に越えたのを確認してからペアで前へ出ましょう。"],
      steps: [
        { shot: 1, title: "前衛を越えるロブ", description: "ロブに対してBが横へ走りDがスイッチで下がる間、通過を確認してAとCが同時に前へ詰めます。" },
        { shot: 2, title: "苦しい返球をコート内で叩く", description: "Aがコート内側でBの苦しい返球を迎撃し、Cが左側と中央を守ります。" },
        { shot: 3, title: "オープン短角へボレー決定", description: "Bが戻る前にAが空いた目の前のショートアングルへボレーを差し込みます。" },
      ],
    },
    es: {
      whenToUse: ["El jugador de red rival se pega demasiado a la cinta, dejando espacio arriba para un globo profundo."],
      cautions: ["Un globo corto o bajo acaba en remate: confirma que supera al jugador de red antes de subir juntos."],
      steps: [
        { shot: 1, title: "Globo sobre el Jugador de Red", description: "B corre en diagonal tras el globo y D cambia hacia atrás; A y C suben juntos al pasar la bola." },
        { shot: 2, title: "Entrar en Pista ante la Defensa", description: "A golpea dentro de pista la respuesta apurada mientras C cubre izquierda y centro." },
        { shot: 3, title: "Volea en Ángulo Corto", description: "Antes de que B pueda volver adelante, A define al ángulo corto libre frente a él." },
      ],
    },
    ko: {
      whenToUse: ["상대 네트 플레이어가 네트에 바짝 붙어 있어 머리 위로 넘길 로브 공간이 충분할 때."],
      cautions: ["짧거나 낮은 로브는 스매시로 연결되므로 공이 전위 키를 확실히 넘긴 것을 보고 함께 전진하세요."],
      steps: [
        { shot: 1, title: "전위 머리 위 로브", description: "B가 로브를 쫓아가고 D가 스위치해 물러나는 사이 A와 C가 함께 네트로 전진합니다." },
        { shot: 2, title: "수비 리턴 압박", description: "어렵게 넘어온 공을 A가 코트 안에서 받아치고 C는 왼쪽과 중앙을 커버합니다." },
        { shot: 3, title: "짧은 각도 발리 마무리", description: "B가 앞으로 복귀하기 전에 A가 앞쪽 열린 짧은 각도로 발리를 꽂아 넣습니다." },
      ],
    },
  },
  "two-up": {
    ja: {
      whenToUse: ["自分たちのペアが2人ともネットを取り、相手がベースライン後方に押し込められているとき。"],
      cautions: ["2人同時にネットへ詰め過ぎないでください。ロブへの警戒とセンターの隙間を常に意識しましょう。"],
      steps: [
        { shot: 1, title: "深く押さえるボレー", description: "Aが深いボレーで相手を後ろに釘付けにし、Cが無理のない範囲で中央へ寄ります。" },
        { shot: 2, title: "味方がミドル返球を処理", description: "Cが自分寄りのセンター返球を捌き、Aが逆サイドをカバーします。" },
        { shot: 3, title: "ショートアングルで仕留める", description: "相手がまだ後ろに残っている間に、Cが次のボレーを浅い前方の角へ柔らかく落とします。" },
      ],
    },
    es: {
      whenToUse: ["Tu pareja domina ambas posiciones en la red mientras los rivales siguen clavados en el fondo."],
      cautions: ["Evitad pegaros juntos a la cinta: vigilad el globo y cerrad el pasillo entre ambos."],
      steps: [
        { shot: 1, title: "Volea Profunda de Fijación", description: "A volea profundo para mantener atrás al rival mientras C desliza suave hacia el centro." },
        { shot: 2, title: "El Compañero Cubre el Centro", description: "C resuelve la bola al medio de su lado mientras A protege la otra mitad." },
        { shot: 3, title: "Definición en Ángulo Corto", description: "Con los rivales aún en el fondo, C coloca suavemente la siguiente volea al ángulo corto." },
      ],
    },
    ko: {
      whenToUse: ["우리 팀 두 명 모두 네트에 자리 잡았고 상대가 베이스라인 뒤쪽에 묶여 있을 때."],
      cautions: ["두 선수가 동시에 네트에 너무 바짝 붙지 말고 로브와 두 사람 사이 중앙 빈틈을 늘 경계하세요."],
      steps: [
        { shot: 1, title: "상대를 묶는 깊은 발리", description: "A가 깊은 발리로 상대를 뒤쪽에 고정하고 C는 부드럽게 중앙 쪽으로 좁혀줍니다." },
        { shot: 2, title: "파트너의 중앙 볼 처리", description: "C가 자기 쪽으로 온 중앙 공을 안정적으로 처리하고 A는 반대쪽을 지킵니다." },
        { shot: 3, title: "짧은 각도 마무리", description: "상대가 여전히 뒤에 있는 틈을 타 C가 다음 발리를 앞쪽 짧은 각도로 떨어뜨립니다." },
      ],
    },
  },
  "beat-i": {
    ja: {
      whenToUse: ["Iフォーメーションで前衛がサーブ後に明確にどちらか一方のサイドへ動くとき。"],
      cautions: ["もし前衛がサイドへ動かずセンターに残った場合は、機械的に中央へ打たず空いたコースへ切り替えます。"],
      steps: [
        { shot: 1, title: "空いたセンターへリターン", description: "Dが外側へ動いた隙を突き、AがDのリーチを外してセンター後方のサーバーBへ打ちます。" },
        { shot: 2, title: "浮いた返球にパートナーが詰める", description: "Bから少し浮いた返球を見てCが前へ詰めてカットし、Aはロブに備えます。" },
        { shot: 3, title: "逆サイドへアングル決定", description: "Dが遠いサイドに残されたままの状態で、CがBの前方の浅いアングルへボレーを決めます。" },
      ],
    },
    es: {
      whenToUse: ["Frente a una formación en I donde el jugador de red rompe claramente hacia una banda tras el saque."],
      cautions: ["Si el jugador de red aguanta el centro en lugar de abrirse, ajústate al lado libre sin golpear mecánico."],
      steps: [
        { shot: 1, title: "Atacar el Centro Libre", description: "Al abrirse D, A pasa el resto fuera de su alcance obligando a B a jugar desde el centro." },
        { shot: 2, title: "El Compañero Cierra sobre Bola Alta", description: "Al ver una respuesta elevada de B, C avanza para interceptar mientras A vigila el globo." },
        { shot: 3, title: "Definición Angular", description: "Con D aún fijado en la banda opuesta, C volea al ángulo corto delante de B." },
      ],
    },
    ko: {
      whenToUse: ["상대의 I 포메이션 전위가 서브 후 한쪽 사이드라인으로 움직이는 방향이 뚜렷할 때."],
      cautions: ["전위가 옆으로 빠지지 않고 중앙에 머무른다면 기계적으로 중앙을 노리지 말고 열린 측면을 공략하세요."],
      steps: [
        { shot: 1, title: "비워진 중앙으로 리턴", description: "D가 바깥으로 움직이자 A가 손이 닿지 않는 중앙으로 공을 보내 서버 B가 중앙에서 치게 만듭니다." },
        { shot: 2, title: "뜬 공에 파트너 전진 차단", description: "B의 리턴이 살짝 뜨자 C가 앞으로 치고 나가 가로채고 A는 로브를 경계합니다." },
        { shot: 3, title: "빈 공간 앵글 발리 마무리", description: "D가 반대쪽 사이드에 묶여 있는 사이 C가 B 앞쪽 짧은 각도로 발리를 꽂습니다." },
      ],
    },
  },
};
