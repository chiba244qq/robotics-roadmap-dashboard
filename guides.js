// 日本語実践学習ガイドデータ（各教材ごとの要点・手順・コード例・つまずき対策）
const LEARNING_GUIDES = {
  "falstad": {
    title: "Falstad Circuit Simulator",
    tag: "Month 1 / 電子回路シミュレータ",
    url: "https://www.falstad.com/circuit/",
    embeddable: true,
    purpose: "実際の部品を焼損させる前に、電圧・電流・抵抗の関係（オームの法則）と電流の向きを視覚的に直感理解するためのブラウザ回路シミュレータです。",
    steps: [
      "ページを開くとサンプル回路が動いています。まず上部メニュー「Circuits」→「Blank Circuit」で白紙にします。",
      "右クリック（または上部「Draw」メニュー）→「Inputs and Sources」→「Add Voltage Source (2-terminal)」を選び、ドラッグして直流電源（例: 5V）を置きます。",
      "「Draw」→「Add Resistor」（抵抗）と「Outputs and Labels」→「Add LED」を配置し、「Add Wire」で電源＋ → 抵抗 → LED → 電源− を繋ぎます。",
      "緑色の点が移動するアニメーションで「電流が流れているか」を確認し、部品にマウスカーソルを合わせると右下に電圧(V)・電流(mA)が表示されます。"
    ],
    codeTitle: "安全確認の計算式（LED保護抵抗の例）",
    code: "電源電圧 Vs = 5.0V, LED順方向電圧 Vf = 2.0V, 目標電流 I = 15mA (0.015A)\n必要な抵抗値 R = (Vs - Vf) / I = (5.0 - 2.0) / 0.015 = 200 Ω\n→ 身近な 220Ω または 330Ω の抵抗を選べばLEDを焼かずに点灯できます。",
    pitfalls: [
      "回路が閉ループ（＋から出て−に戻る輪）になっていないと電流は 0mA になります。",
      "LEDには極性（向き）があります。逆に繋ぐと流れないため、右クリック「Swap Terminals」で向きを反転させて試してください。"
    ]
  },
  "tinkercad": {
    title: "Tinkercad Circuits",
    tag: "Month 1–2 / 仮想ブレッドボード & Arduino",
    url: "https://www.tinkercad.com/circuits",
    embeddable: false,
    embedNote: "Tinkercad はセキュリティ設定（X-Frame-Options: SAMEORIGIN）により iframe 埋め込みが制限されています。",
    purpose: "実物のブレッドボード配線やマルチメータ測定、Arduinoのコード実行をブラウザ上で安全にシミュレーションできます。",
    steps: [
      "無料アカウントでログイン後、「作成」→「回路」を選択します。",
      "右側のコンポーネント一覧から「ブレッドボード（小）」「Arduino Uno R3」「抵抗」「LED」「マルチメータ」をドラッグ配置します。",
      "ブレッドボードの穴は「上下の電源ライン（＋/−）は横一列」、「中央の5穴（a-e / f-j）は縦一列」が内部で繋がっています。",
      "マルチメータを「電圧（V）」モードにしてLEDの両端に繋ぎ、「シミュレーション開始」を押して実測値を確認します。"
    ],
    codeTitle: "ブレッドボード配線の基本チェック",
    code: "1. 赤いライン(+)に5V、黒いライン(-)にGNDを接続する\n2. 抵抗はLEDのアノード(+)側またはカソード(-)側に直列で挟む\n3. 右上の「コード」ボタンから「テキスト(C++)」を選ぶとArduinoコードを直接編集可能",
    pitfalls: [
      "電源ラインの「＋」と「−」を直接ワイヤーで繋ぐとショート（短絡）警告が出ます。",
      "マルチメータで電流（A）を測る場合は回路に「直列」、電圧（V）を測る場合は部品に「並列」に繋ぎます。"
    ]
  },
  "progit": {
    title: "Pro Git Book（日本語版あり）",
    tag: "Month 1 / バージョン管理",
    url: "https://git-scm.com/book/en/v2",
    embeddable: true,
    purpose: "ロボット開発のコード・回路図・失敗ログを体系的に記録し、ポートフォリオとしてGitHubへ公開するための必須スキルです。",
    steps: [
      "作業フォルダを作成し、`git init` でリポジトリを初期化します。",
      "ビルド生成物や一時ファイル（`__pycache__/`, `.DS_Store` 等）を除外するため `.gitignore` を作成します。",
      "作業の区切りごとに `git status` → `git add .` → `git commit -m \"変更内容\"` を実行する習慣をつけます。",
      "GitHub上にリポジトリを作成し、`git push` で公開します。"
    ],
    codeTitle: "毎日使う最小 Git コマンドセット",
    code: "git status                  # 変更されたファイルを確認\ngit add -A                  # 変更をステージング\ngit commit -m \"feat: ...\"   # 変更意図をメッセージにして記録\ngit push origin main        # GitHubへアップロード",
    pitfalls: [
      "APIキーやパスワード等の認証情報をコミットしないよう、必ず `.gitignore` を最初に設定してください。",
      "動いていた状態に戻れるよう、実験やパラメータ変更の前に小さくコミットを刻むのが安全です。"
    ]
  },
  "python": {
    title: "Python 公式チュートリアル",
    tag: "Month 1 / 基礎プログラミング",
    url: "https://docs.python.org/3/tutorial/",
    embeddable: true,
    purpose: "ROS 2ノード作成、OpenCV画像処理、PyTorch/LeRobotによるAI制御まで、ロボティクスのソフトウェア全体で使う基礎言語を固めます。",
    steps: [
      "プロジェクトごとに `python3 -m venv .venv` で仮想環境を作り、依存ライブラリの衝突を防ぎます。",
      "基本構文（リスト・辞書・関数・クラス・例外処理 `try/except`）を対話シェルではなく `.py` スクリプトで書いて動かします。",
      "ロボット制御では `time.sleep()` による周期実行や `pyserial` を使ったマイコンとのシリアル通信がよく使われます。"
    ],
    codeTitle: "仮想環境の作成とシリアル通信の最小例",
    code: "# 仮想環境の作成と有効化 (macOS/Linux)\npython3 -m venv .venv\nsource .venv/bin/activate\n\n# Python基本スクリプト確認\npython3 -c \"import sys; print(sys.version)\"",
    pitfalls: [
      "OS標準のPythonに直接 `pip install` すると環境が壊れやすいため、必ず仮想環境（venv）を有効化してからパッケージを入れてください。"
    ]
  },
  "rnt": {
    title: "Random Nerd Tutorials (ESP32)",
    tag: "Month 2 / ESP32 マイコン制御",
    url: "https://randomnerdtutorials.com/projects-esp32/",
    embeddable: true,
    purpose: "Wi-Fi/Bluetooth内蔵で安価・高性能な ESP32 を使い、GPIO制御・センサー読み取り・無線テレメトリを実装するための定番教材です。",
    steps: [
      "Arduino IDE をインストールし、「環境設定」の「追加のボードマネージャURL」に ESP32 のパッケージURLを登録してボードをインストールします。",
      "USBケーブルでPCと接続し、ボード一覧から使用中の ESP32（例: `ESP32 Dev Module`）とシリアルポートを選択します。",
      "まずは GPIO 出力（Lチカ）と `Serial.println()` でのデバッグ出力を確認し、次にセンサー値の読み取りへ進みます。"
    ],
    codeTitle: "ESP32 シリアルモニタ出力の最小スケッチ",
    code: "void setup() {\n  Serial.begin(115200); // ESP32は115200bpsがよく使われます\n  pinMode(2, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(2, HIGH);\n  Serial.println(\"LED ON\");\n  delay(500);\n  digitalWrite(2, LOW);\n  delay(500);\n}",
    pitfalls: [
      "充電専用USBケーブルではPCに認識されません。必ず「データ通信対応」のUSBケーブルを使用してください。",
      "ESP32 の GPIO は 3.3V ロジックです。5V 出力のセンサーを直接繋ぐと破損する恐れがあるため、分圧抵抗やレベルシフタを使ってください。"
    ]
  },
  "dronebot": {
    title: "DroneBot Workshop",
    tag: "Month 2 / モーター制御 & PWM",
    url: "https://dronebotworkshop.com/",
    embeddable: true,
    purpose: "マイコンのピンから直接モーターを回せない理由（電流不足・逆起電力）を理解し、モータードライバ（Hブリッジ）とPWM制御をマスターします。",
    steps: [
      "マイコン（Arduino/ESP32）とモーター用電源（電池ボックス等）は原則分け、**GND（マイナス極）だけを共通接続**します。",
      "L298N や TB6612FNG などのモータードライバを使い、方向制御ピン（IN1/IN2）と速度制御ピン（ENA/PWM）を配線します。",
      "PWM値（0〜255）を段階的に変え、モーターが動き始める最小デューティ比（不感帯）を確認します。"
    ],
    codeTitle: "Hブリッジ（DCモーター1ch）のPWM制御イメージ",
    code: "// IN1=HIGH, IN2=LOW で正転 / ENA(PWMピン)で速度制御\ndigitalWrite(IN1, HIGH);\ndigitalWrite(IN2, LOW);\nanalogWrite(ENA, 180); // 0(停止) 〜 255(最大速度)",
    pitfalls: [
      "マイコンとモータードライバの GND を繋ぎ忘れると、信号が基準電位を持てずモーターが暴走または無反応になります。",
      "PCのUSB給電だけで大型モーターを回すと電圧降下でマイコンがリセットされるため、モーター電源は別バッテリーを用意してください。"
    ]
  },
  "arduino": {
    title: "Arduino 公式ドキュメント",
    tag: "Month 2 / 組込み基礎 API",
    url: "https://docs.arduino.cc/",
    embeddable: true,
    purpose: "`digitalWrite`, `analogRead`, `pulseIn`, `Servo` ライブラリなど、センサーとアクチュエータを繋ぐ基本APIの正確な仕様を確認します。",
    steps: [
      "超音波距離センサー（HC-SR04等）を使い、Trigピンに10マイクロ秒のパルスを送ってEchoピンの反射時間を計測します。",
      "音速（約340m/s = 0.034cm/μs）を使って距離(cm)へ変換し、閾値（例: 20cm以下）で障害物回避ロジックを書きます。"
    ],
    codeTitle: "超音波センサー（HC-SR04）距離計測の基本",
    code: "digitalWrite(TRIG_PIN, LOW); delayMicroseconds(2);\ndigitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10);\ndigitalWrite(TRIG_PIN, LOW);\nlong duration = pulseIn(ECHO_PIN, HIGH, 30000); // 30msタイムアウト\nfloat distance_cm = duration * 0.034 / 2.0;",
    pitfalls: [
      "`pulseIn()` にタイムアウトを指定しないと、反射が返らない場合に処理が1秒間ブロックされ、ロボットの反応が鈍くなります。"
    ]
  },
  "onshape": {
    title: "Onshape Learning Center",
    tag: "Month 3 / クラウド CAD 設計",
    url: "https://learn.onshape.com/",
    embeddable: true,
    embedNote: "コースの受講には無料アカウントでのサインインが必要な場合があります（表示されない場合は右上の別タブボタンをご利用ください）。",
    purpose: "インストール不要でブラウザ上で動作するパラメトリックCADを使い、モーターやセンサーを取り付ける自作シャーシ・ブラケットを設計します。",
    steps: [
      "「Document」を作成し、「Part Studio」で平面（Top等）を選んで「Sketch」を開始します。",
      "外形とネジ穴を描き、必ず寸法（Dimension）を入れて線分が黒色（完全拘束）になるようにします。",
      "「Extrude（押し出し）」で立体化し、モーター軸やベアリングが嵌まる穴には **+0.2〜0.3mm のクリアランス（公差）** を設けます。",
      "パーツを右クリック→「Export」から「STL（単位: Millimeter）」形式で出力し、3Dプリンタのスライサーへ渡します。"
    ],
    codeTitle: "3Dプリント向け設計の目安値（FDM方式 PLA想定）",
    code: "・M3ネジの通し穴: 直径 3.2 〜 3.4 mm\n・M3ネジのタップ/セルフタップ穴: 直径 2.7 〜 2.8 mm\n・最小肉厚（強度が必要なブラケット）: 2.5 〜 3.0 mm 以上\n・嵌め合いクリアランス: 片側 0.15 〜 0.25 mm",
    pitfalls: [
      "CAD上で図面通りのぴったりサイズ（例: 3.0mm軸に3.0mm穴）で作ると、3Dプリント時の樹脂の膨張で絶対に入りません。必ず公差を入れてください。"
    ]
  },
  "freecad": {
    title: "FreeCAD 入門ガイド",
    tag: "Month 3 / オープンソース CAD",
    url: "https://wiki.freecad.org/Getting_started",
    embeddable: true,
    purpose: "完全無料・ローカル完結で商用制限のないオープンソースCADを使い、オフライン環境でも部品設計・STEP/STL変換を行えるようにします。",
    steps: [
      "ワークベンチを「Part Design」に切り替え、「Create Body」→「Create Sketch」の順で作成します。",
      "「Pad（押し出し）」や「Pocket（穴あけ）」を使って形状を作り、必要に応じて「Fillet（角丸め）」で応力集中を防ぎます。",
      "「Mesh Design」ワークベンチまたは「File > Export」で STL / STEP ファイルを出力します。"
    ],
    codeTitle: "FreeCAD 基本ワークフロー",
    code: "Part Design → Create Body → Create Sketch (XY平面)\n→ 拘束付きスケッチ (自由度 0 を確認) → Pad (厚み付け)\n→ Mesh Design / Export → .stl 出力",
    pitfalls: [
      "1つの Body 内で形状が完全に分離する操作（宙に浮いたパーツ）はエラーになるため、別部品は新しい Body として作成してください。"
    ]
  },
  "soarm100": {
    title: "SO-ARM100 / SO-101 オープンソースアーム",
    tag: "Month 3, 6 / 実機ロボットアーム",
    url: "https://github.com/TheRobotStudio/SO-ARM100",
    embeddable: false,
    embedNote: "GitHub はセキュリティ設定（X-Frame-Options: deny / CSP frame-ancestors 'none'）により iframe 埋め込みを禁止しています。",
    purpose: "約$120〜$130規模の低コストで構成でき、Month 6 の Hugging Face LeRobot による模倣学習（Leader-Follower構成）にそのまま使える実機アームです。",
    steps: [
      "リポジトリの README と BOM（部品表：Feetech STS3215 サーボ、制御基板、電源等）を確認し、必要パーツを揃えます。",
      "STL ファイルを3Dプリント（推奨インフィル・サポート設定はリポジトリ記載に準拠）します。",
      "**重要**: 組み立て前に必ず各サーボへ一意の ID（1〜6）を割り当て、中立位置（ゼロ点）をキャリブレーションしてからホーンを固定します。"
    ],
    codeTitle: "組み立て時の最重要チェック",
    code: "1. サーボID設定前に全部組み上げると、同じID同士が衝突して動きません\n2. 電源電圧（例: 5V版か12V版か）をサーボ仕様と必ず一致させること\n3. 配線は関節の可動域で引っ張られないよう余裕を持たせる",
    pitfalls: [
      "サーボの初期中立位置を合わせずにアームを組むと、通電時に可動限界を超えてギアを破損する恐れがあります。"
    ]
  },
  "ros2": {
    title: "ROS 2 Humble 公式チュートリアル",
    tag: "Month 4 / ロボットミドルウェア",
    url: "https://docs.ros.org/en/humble/Tutorials.html",
    embeddable: true,
    purpose: "センサー・制御・AIを疎結合な「Node」に分割し、「Topic（Pub/Sub）」で通信させる業界標準アーキテクチャを習得します。",
    steps: [
      "Ubuntu 上で `source /opt/ros/humble/setup.bash` を読み込み、`ros2 run demo_nodes_cpp talker` 等で動作確認します。",
      "`ros2 pkg create --build-type ament_python my_pkg` で自分のワークスペースパッケージを作成します。",
      "`rclpy` を継承した Publisher ノードと Subscriber ノードを書き、`colcon build` して `ros2 topic echo` で通信を確認します。"
    ],
    codeTitle: "ROS 2 最小 Publisher ノード（Python / rclpy）",
    code: "import rclpy\nfrom rclpy.node import Node\nfrom std_msgs.msg import String\n\nclass MinimalPub(Node):\n    def __init__(self):\n        super().__init__('minimal_pub')\n        self.pub = self.create_publisher(String, 'chatter', 10)\n        self.create_timer(0.5, lambda: self.pub.publish(String(data='hello')))\n\nrclpy.init()\nrclpy.spin(MinimalPub())",
    pitfalls: [
      "新しいターミナルを開くたびに `source /opt/ros/humble/setup.bash` と `source install/setup.bash` を忘れると `package not found` になります（`~/.bashrc` への追記推奨）。"
    ]
  },
  "gazebo": {
    title: "Gazebo シミュレータ公式Docs",
    tag: "Month 4 / 物理シミュレーション",
    url: "https://gazebosim.org/docs",
    embeddable: true,
    purpose: "実機を壊すリスクなしに、物理演算・LiDARセンサー・カメラを仮想空間で動かし、ROS 2 と連携させる環境を作ります。",
    steps: [
      "ロボットの形状・質量・関節を記述した URDF（または SDF）ファイルを用意します。",
      "Gazebo を起動してモデルをスポーンさせ、`ros_gz_bridge` を介して ROS 2 の `/cmd_vel` トピックと Gazebo の車輪制御を接続します。",
      "`teleop_twist_keyboard` でキーボードから仮想ロボットを操縦し、RViz2 上でセンサー点群を確認します。"
    ],
    codeTitle: "ROS 2 からの速度指令確認コマンド",
    code: "# 仮想ロボットへ前進指令を送る例\nros2 topic pub /cmd_vel geometry_msgs/msg/Twist \"{linear: {x: 0.2}, angular: {z: 0.0}}\" -r 10",
    pitfalls: [
      "URDF の慣性モーメント（`<inertial>`）がゼロや極端に小さいと、物理演算が爆発してロボットが空へ飛んでいきます。"
    ]
  },
  "nav2": {
    title: "Nav2 公式ドキュメント",
    tag: "Month 4 / 自律ナビゲーション & SLAM",
    url: "https://docs.nav2.org/",
    embeddable: true,
    purpose: "LiDAR データから地図を作成（SLAM）し、障害物を避けながら指定座標へ自律移動するスタックの全体像を動かして理解します。",
    steps: [
      "まず TurtleBot3 等の公式サンプルを使って Gazebo 上で `slam_toolbox` を起動し、手動操縦で部屋の地図（Occupancy Grid）を作成・保存します。",
      "保存した地図を読み込んで Nav2 を起動し、RViz2 の「2D Pose Estimate」で初期位置を合わせた後、「Nav2 Goal」で目的地をクリックして自律走行させます。"
    ],
    codeTitle: "地図保存コマンド例（map_saver_cli）",
    code: "ros2 run nav2_map_server map_saver_cli -f ~/my_map",
    pitfalls: [
      "RViz2 で「2D Pose Estimate（初期自己位置の指定）」を行わないと、ロボットが地図上のどこにいるか分からず移動を開始しません。"
    ]
  },
  "opencv": {
    title: "OpenCV 公式ドキュメント",
    tag: "Month 5 / コンピュータビジョン",
    url: "https://docs.opencv.org/",
    embeddable: false,
    embedNote: "OpenCV Docs はセキュリティ設定（X-Frame-Options: SAMEORIGIN）により iframe 埋め込みが制限されています。",
    purpose: "カメラ画像から特定の色・マーカー・物体を検出し、ロボットの座標系へ渡して視覚フィードバック制御を実現します。",
    steps: [
      "`cv2.VideoCapture(0)` でカメラ映像を取得し、チェッカーボード画像を使ってカメラキャリブレーション（歪み補正）の概念を学びます。",
      "照明変化に強くするため色空間を BGR から HSV へ変換し、`cv2.inRange()` で特定色のマスク画像を作成します。",
      "`cv2.moments()` でマスク領域の重心座標 `(cx, cy)` を計算し、画面中央とのズレ量からロボットの回転角を制御します。"
    ],
    codeTitle: "HSV色抽出と重心計算の最小 Python コード",
    code: "import cv2, numpy as np\n\ncap = cv2.VideoCapture(0)\nret, frame = cap.read()\nhsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)\nmask = cv2.inRange(hsv, np.array([0, 120, 70]), np.array([10, 255, 255]))\nM = cv2.moments(mask)\nif M[\"m00\"] > 0:\n    cx, cy = int(M[\"m10\"] / M[\"m00\"]), int(M[\"m01\"] / M[\"m00\"])",
    pitfalls: [
      "OpenCV の色配列は RGB ではなく **BGR** 順です。また HSV の Hue（色相）は 0〜360 ではなく **0〜179** の範囲を取ります。"
    ]
  },
  "moveit2": {
    title: "MoveIt 2 公式ドキュメント",
    tag: "Month 5 / 運動学 & 軌道計画",
    url: "https://moveit.picknik.ai/main/index.html",
    embeddable: true,
    purpose: "「手先を (x, y, z) に動かしたい」という目標から各関節の角度を逆算（逆運動学: IK）し、障害物と衝突しない軌道を自動生成します。",
    steps: [
      "MoveIt Setup Assistant にロボットアームの URDF を読み込み、可動関節グループ（Planning Group）と自己衝突マトリクスを設定します。",
      "RViz2 の MotionPlanning プラグイン上で手先のインタラクティブマーカーを動かし、「Plan & Execute」で軌道が計算・実行される流れを体験します。",
      "余裕があれば Python / C++ API（MoveGroupInterface）から目標座標をコードで指定して動かします。"
    ],
    codeTitle: "PID制御の基本式（制御ループの復習）",
    code: "error = target - current\nintegral += error * dt\nderivative = (error - prev_error) / dt\noutput = Kp * error + Ki * integral + Kd * derivative\n# Pが大きすぎると振動（発振）し、Dで振動を抑え、Iで定常偏差を消します",
    pitfalls: [
      "関節の可動範囲（Joint Limits）が URDF で狭すぎたり、目標姿勢がアームのリーチ外にあると IK が解けず計画が失敗します。"
    ]
  },
  "lerobot": {
    title: "Hugging Face LeRobot",
    tag: "Month 6 / Physical AI・模倣学習",
    url: "https://github.com/huggingface/lerobot",
    embeddable: false,
    embedNote: "GitHub はセキュリティ設定（X-Frame-Options: deny / CSP frame-ancestors 'none'）により iframe 埋め込みを禁止しています。",
    purpose: "複雑なルールをプログラムで書く代わりに、人間がLeaderアームで実演したデータからニューラルネットワーク（ACT / Diffusion Policy等）に動作を学習させます。",
    steps: [
      "Python 3.10+ 環境に LeRobot リポジトリをクローンし、`pip install -e .` でセットアップします。",
      "キャリブレーションスクリプトを実行し、Leader アームの動きに Follower アームが追従するテレオペレーションを確認します。",
      "数十エピソードのデモデータ（カメラ映像＋関節角度）を記録し、学習済みポリシーを実機で推論実行して成果動画を撮影します。"
    ],
    codeTitle: "LeRobot セットアップ基本コマンド",
    code: "git clone https://github.com/huggingface/lerobot.git\ncd lerobot\npip install -e \".[feetech]\"  # SO-100/101用サーボ依存を含む例",
    pitfalls: [
      "デモ収集時と推論時でカメラの位置や照明環境が大きく変わると、模倣学習ポリシーの成功率が急激に落ちます。"
    ]
  },
  "pytorch": {
    title: "PyTorch 公式チュートリアル",
    tag: "Month 6 / 深層学習基盤",
    url: "https://pytorch.org/tutorials/",
    embeddable: true,
    purpose: "LeRobot 等のロボット学習モデルの裏側で動いている Tensor 演算・GPU 推論・モデル読み込みの仕組みを理解し、エラー切り分けができるようにします。",
    steps: [
      "自分の環境で GPU（CUDA / Apple Silicon MPS）が認識されているかを確認します。",
      "推論実行時は必ず `model.eval()` と `with torch.no_grad():` を付け、不要な勾配計算によるメモリ消費と遅延を防ぎます。"
    ],
    codeTitle: "デバイス確認と推論モードの最小コード",
    code: "import torch\ndevice = \"cuda\" if torch.cuda.is_available() else (\"mps\" if torch.backends.mps.is_available() else \"cpu\")\nprint(\"Using device:\", device)\n\n# 推論時は勾配計算をオフにする\nwith torch.no_grad():\n    action = policy(observation)",
    pitfalls: [
      "入力画像や状態テンソルとモデルが別のデバイス（片方が CPU、片方が GPU）にあると `RuntimeError` が発生するため、`.to(device)` で統一してください。"
    ]
  }
};
