const sql = require('mssql/msnodesqlv8');

const config = {
  server: '.\\SQLEXPRESS',
  database: 'coaeu',
  options: {
    trustedConnection: true,
    trustServerCertificate: true
  }
};

sql.connect(config)
  .then(() => console.log('✅ نجاح الاتصال!'))
  .catch(err => {
    console.error('❌ فشل:');
    console.error('الرسالة:', err.message);
    if (err.originalError) console.error('السبب الحقيقي:', err.originalError.message);
    console.dir(err, { depth: 4 });
  });