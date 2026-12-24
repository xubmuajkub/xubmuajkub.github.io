// Project data. `type` and `role` carry per-language copy.
const P = (id, name, company, stack, type, role, url) =>
  ({ id, name, company, stack, type, role, url });

const R = {
  sr:  {en:'Senior Developer',vi:'Lập trình viên cấp cao',th:'นักพัฒนาอาวุโส',lo:'ນັກພັດທະນາອາວຸໂສ'},
  jr:  {en:'Junior Developer',vi:'Lập trình viên',th:'นักพัฒนาระดับต้น',lo:'ນັກພັດທະນາລະດັບຕົ້ນ'},
  rn:  {en:'Senior React Native Developer',vi:'Lập trình viên React Native cấp cao',th:'นักพัฒนา React Native อาวุโส',lo:'ນັກພັດທະນາ React Native ອາວຸໂສ'},
  rjs: {en:'Senior ReactJS Developer',vi:'Lập trình viên ReactJS cấp cao',th:'นักพัฒนา ReactJS อาวุโส',lo:'ນັກພັດທະນາ ReactJS ອາວຸໂສ'},
  fs:  {en:'Senior Fullstack Developer',vi:'Lập trình viên Fullstack cấp cao',th:'นักพัฒนา Fullstack อาวุโส',lo:'ນັກພັດທະນາ Fullstack ອາວຸໂສ'},
};

const T_ = {
  mobile:   {en:'Mobile application',vi:'Ứng dụng di động',th:'แอปมือถือ',lo:'ແອັບມືຖື'},
  medical:  {en:'Medical app with IoT device integration',vi:'Ứng dụng y tế tích hợp thiết bị IoT',th:'แอปการแพทย์เชื่อมต่ออุปกรณ์ IoT',lo:'ແອັບການແພດເຊື່ອມຕໍ່ອຸປະກອນ IoT'},
  ecom:     {en:'E-commerce platform',vi:'Nền tảng thương mại điện tử',th:'แพลตฟอร์มอีคอมเมิร์ซ',lo:'ແພລດຟອມອີຄອມເມີຊ'},
  invest:   {en:'Investment app (Korea)',vi:'Ứng dụng đầu tư (Hàn Quốc)',th:'แอปการลงทุน (เกาหลี)',lo:'ແອັບການລົງທຶນ (ເກົາຫຼີ)'},
  health:   {en:'Healthcare consulting app',vi:'Ứng dụng tư vấn sức khỏe',th:'แอปให้คำปรึกษาด้านสุขภาพ',lo:'ແອັບໃຫ້ຄຳປຶກສາສຸຂະພາບ'},
  disclose: {en:'Corporate disclosure system',vi:'Hệ thống công bố thông tin doanh nghiệp',th:'ระบบเปิดเผยข้อมูลองค์กร',lo:'ລະບົບເປີດເຜີຍຂໍ້ມູນອົງກອນ'},
  drive:    {en:'Secure file storage',vi:'Lưu trữ tệp bảo mật',th:'ระบบจัดเก็บไฟล์แบบปลอดภัย',lo:'ລະບົບເກັບໄຟລ໌ແບບປອດໄພ'},
  ops:      {en:'Operator app',vi:'Ứng dụng vận hành',th:'แอปสำหรับผู้ดูแลระบบ',lo:'ແອັບສຳລັບຜູ້ດຳເນີນງານ'},
  bank:     {en:'Virtual bank',vi:'Ngân hàng số',th:'ธนาคารเสมือน',lo:'ທະນາຄານເສມືອນ'},
  neobank:  {en:'Green neobank',vi:'Ngân hàng số xanh',th:'นีโอแบงก์สายกรีน',lo:'ນີໂອແບັງສາຍຂຽວ'},
  market:   {en:'Marketplace',vi:'Sàn giao dịch',th:'มาร์เก็ตเพลส',lo:'ຕະຫຼາດອອນລາຍ'},
  dating:   {en:'Dating app',vi:'Ứng dụng hẹn hò',th:'แอปหาคู่',lo:'ແອັບຫາຄູ່'},
  social:   {en:'Social commerce site',vi:'Trang thương mại xã hội',th:'เว็บโซเชียลคอมเมิร์ซ',lo:'ເວັບໂຊຊຽວຄອມເມີຊ'},
  portal:   {en:'Clinician portal',vi:'Cổng dành cho nhân viên y tế',th:'พอร์ทัลสำหรับบุคลากรทางการแพทย์',lo:'ພອດທັນສຳລັບບຸກຄະລາກອນທາງການແພດ'},
  hiring:   {en:'AI writing tool for hiring',vi:'Công cụ viết AI cho tuyển dụng',th:'เครื่องมือเขียนด้วย AI สำหรับสรรหาบุคลากร',lo:'ເຄື່ອງມືຂຽນດ້ວຍ AI ສຳລັບການສັນຫາ'},
  wallet:   {en:'Mobile wallet',vi:'Ví di động',th:'กระเป๋าเงินบนมือถือ',lo:'ກະເປົາເງິນມືຖື'},
  device:   {en:'Bluetooth LE companion app',vi:'Ứng dụng đồng hành thiết bị Bluetooth LE',th:'แอปคู่กับอุปกรณ์ Bluetooth LE',lo:'ແອັບຄູ່ກັບອຸປະກອນ Bluetooth LE'},
  proprty:  {en:'Property management platform',vi:'Nền tảng quản lý bất động sản cho thuê',th:'แพลตฟอร์มบริหารจัดการที่พัก',lo:'ແພລດຟອມບໍລິຫານຈັດການທີ່ພັກ'},
  platform: {en:'Email marketing platform',vi:'Nền tảng email marketing',th:'แพลตฟอร์มการตลาดผ่านอีเมล',lo:'ແພລດຟອມການຕະຫຼາດຜ່ານອີເມວ'},
};

// Roughly most recent first.
const PROJECTS = [
  P('stayra','Stayra','Freelance',['NestJS','TypeORM','PostgreSQL/PostGIS','Redis','Nuxt 4','Flutter','Next.js'],T_.proprty,R.fs,'https://stayra.la'),
  P('bylateral','Bylateral','Innovators Hub Asia',['NestJS','Prisma','PostgreSQL','RabbitMQ','React'],T_.bank,R.fs),
  P('harkmed-web','HARKmed Web','Innovators Hub Asia',['React','Redux Toolkit','TypeScript','Tailwind'],T_.portal,R.rjs,'https://www.harkmedical.com'),
  P('obello','Obello','Innovators Hub Asia',['React','TypeScript','MUI','React Query','GrowthBook','Bun'],T_.platform,R.fs,'https://www.obello.com'),
  P('msc','MessageClub Operator','DigiEx Group',['React Native','Expo','TypeScript','Tailwind'],T_.ops,R.rn),
  P('oncash','ON-CASH','DigiEx Group',['React Native','React','NestJS','TypeScript','MySQL'],T_.wallet,R.rn),
  P('harkmed','HARKmed','Innovators Hub Asia',['React Native','MySQL','MongoDB'],T_.medical,R.sr,'https://play.google.com/store/apps/details?id=com.harkmed.sashable'),
  P('sasha','Sasha BLE','Freelance',['React Native','Redux Toolkit','TypeScript','Tailwind'],T_.device,R.sr,'https://play.google.com/store/apps/details?id=com.harkmed.sashable'),
  P('greennation','Green Nation','DigiEx Group',['React Native','React','TypeScript','Tailwind'],T_.neobank,R.fs),
  P('bulting','Bulting','DigiEx Group',['React Native','React','Redux','Java'],T_.dating,R.fs),
  P('kookrule','kookRule','DigiEx Group',['React','React Native','Java'],T_.market,R.fs),
  P('pref','PREF Inc','DigiEx Group',['React','MongoDB','MySQL'],T_.ecom,R.rjs),
  P('haksoop','Haksoop','DigiEx Group',['React Native','NestJS','TypeORM','TypeScript'],T_.market,R.fs),
  P('branway','Branway','DigiEx Group',['Next.js','React','MobX','TypeScript'],T_.social,R.rjs),
  P('itruck','iTruck','DigiEx Group',['React Native','Expo','TypeScript','Java','MySQL'],T_.market,R.fs,'https://www.itruck.co.kr'),
  P('mercado','Mercado','DigiEx Group',['React','React Native','Node.js'],T_.ecom,R.fs),
  P('bancow','BanCow','DigiEx Group',['React Native','Expo','Redux Toolkit','TypeScript'],T_.invest,R.sr,'https://play.google.com/store/apps/details?id=com.stockeeper.stockeeperapp'),
  P('camping','Easy Camping','DigiEx Group',['React Native','TypeScript'],T_.mobile,R.sr,'https://apps.apple.com/kr/app/id1596878645'),
  P('myfarm','my.farm','689Cloud',['React Native','React','TypeScript','Android'],T_.ecom,R.sr,'https://play.google.com/store/apps/details?id=com.myfarmplace.mobile'),
  P('supercoder','SuperCoder Text Gen','DigiEx Group',['Angular','TypeScript','Java'],T_.hiring,R.fs),
  P('careaid','Care-Aid System','689Cloud',['React Native','Expo','Redux Toolkit','React'],T_.market,R.sr,'https://play.google.com/store/apps/details?id=com.careaid.mobileapp'),
  P('selfcare','Self-Care','689Cloud',['React Native','React','TypeScript'],T_.health,R.sr),
  P('pharma','Pharma Disclosure System','689Cloud',['React','Java'],T_.disclose,R.sr),
  P('drive-mobile','689Cloud Secure Drive Mobile','689Cloud',['React Native'],T_.drive,R.sr),
  P('carereach','Care Reach','689Cloud',['NativeScript'],T_.mobile,R.jr),
  P('drive-web','689Cloud Secure Drive','689Cloud',['Angular','AngularJS','Java'],T_.drive,R.jr,'https://689cloud.com'),
];

const JOBS = [
  { company:'Innovators Hub Asia', start:'2023.03', end:null, current:true,
    role:{en:'Senior Software Development Engineer',vi:'Kỹ sư phát triển phần mềm cấp cao',th:'วิศวกรพัฒนาซอฟต์แวร์อาวุโส',lo:'ວິສະວະກອນພັດທະນາຊອບແວອາວຸໂສ'} },
  { company:'DigiEx Group', start:'2021.11', end:'2023.03',
    role:{en:'Senior ReactJS Developer',vi:'Lập trình viên ReactJS cấp cao',th:'นักพัฒนา ReactJS อาวุโส',lo:'ນັກພັດທະນາ ReactJS ອາວຸໂສ'} },
  { company:'689Cloud', start:'2019.02', end:'2021.11',
    role:{en:'Senior Software Engineer',vi:'Kỹ sư phần mềm cấp cao',th:'วิศวกรซอฟต์แวร์อาวุโส',lo:'ວິສະວະກອນຊອບແວອາວຸໂສ'} },
];

const SKILLS = [
  { name:{en:'Frontend',vi:'Frontend',th:'ฟรอนต์เอนด์',lo:'ດ້ານໜ້າ (Frontend)'},
    items:'React, Next.js, TypeScript, Redux Toolkit, React Query, Tailwind CSS, Nuxt, Angular' },
  { name:{en:'Mobile',vi:'Di động',th:'มือถือ',lo:'ມືຖື'},
    items:'React Native, Expo, Flutter, Bluetooth LE, Android Studio, Xcode' },
  { name:{en:'Backend',vi:'Backend',th:'แบ็กเอนด์',lo:'ດ້ານຫຼັງ (Backend)'},
    items:'NestJS, Node.js, Java, Spring Boot, REST APIs, RabbitMQ' },
  { name:{en:'Data and delivery',vi:'Dữ liệu và triển khai',th:'ข้อมูลและการส่งมอบระบบ',lo:'ຖານຂໍ້ມູນ ແລະ ການນຳໃຊ້ລະບົບ'},
    items:'PostgreSQL, MySQL, MongoDB, Redis, Docker, AWS S3, Git, CI/CD' },
];
