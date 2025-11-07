import * as SQLite from 'expo-sqlite';

const DB_NAME = 'clinic.db';

function openDb() {
  return SQLite.openDatabase(DB_NAME);
}

// looser types to avoid build-time type issues in a plain expo project
function execSql(db: any, sql: string, args: any[] = []) {
  return new Promise<any[]>((resolve, reject) => {
    db.transaction((tx: any) => {
      tx.executeSql(
        sql,
        args,
        (_t: any, result: any) => resolve(result.rows._array),
        (_t: any, error: any) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

export async function initDB() {
  const db: any = openDb();

  // create patients table
  await execSql(db, `CREATE TABLE IF NOT EXISTS patients (
    id INTEGER PRIMARY KEY NOT NULL,
    name TEXT,
    phone TEXT,
    gender TEXT,
    total INTEGER DEFAULT 0,
    paid INTEGER DEFAULT 0,
    pending INTEGER DEFAULT 0
  );`);

  // create appointments table
  await execSql(db, `CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY NOT NULL,
    patientId INTEGER,
    title TEXT,
    notes TEXT,
    date TEXT,
    status TEXT
  );`);

  // seed sample data if no patients
  const rows: any[] = await execSql(db, 'SELECT * FROM patients LIMIT 1');
  if (rows.length === 0) {
    await seedSampleData(db);
  }

  return db;
}

async function seedSampleData(db: any) {
  const samplePatients = [
    { name: 'Kunal Mishra', phone: '919849483878', gender: 'male', total: 2400, paid: 0, pending: 2400 },
    { name: 'Priya Sharma', phone: '919812345678', gender: 'female', total: 1200, paid: 200, pending: 1000 },
    { name: 'Amit Singh', phone: '919800112233', gender: 'male', total: 800, paid: 800, pending: 0 },
  ];

  for (const p of samplePatients) {
    await execSql(db, 'INSERT INTO patients (name, phone, gender, total, paid, pending) VALUES (?, ?, ?, ?, ?, ?)', [
      p.name, p.phone, p.gender, p.total, p.paid, p.pending,
    ]);
  }

  // add a couple appointments
  const patients = await execSql(db, 'SELECT * FROM patients');
  if (patients.length) {
    const firstId = patients[0].id;
    await execSql(db, 'INSERT INTO appointments (patientId, title, notes, date, status) VALUES (?, ?, ?, ?, ?)', [
      firstId, 'General Checkup', 'Initial consultation', new Date().toISOString(), 'upcoming',
    ]);
  }
}

export async function getPatients() {
  const db: any = openDb();
  return await execSql(db, 'SELECT * FROM patients ORDER BY id DESC');
}

export async function addPatient(patient: { name: string; phone?: string; gender?: string; total?: number; paid?: number; pending?: number }) {
  const db: any = openDb();
  await execSql(db, 'INSERT INTO patients (name, phone, gender, total, paid, pending) VALUES (?, ?, ?, ?, ?, ?)', [
    patient.name,
    patient.phone || '',
    patient.gender || '',
    patient.total || 0,
    patient.paid || 0,
    patient.pending || 0,
  ]);
  return await getPatients();
}

export async function getAppointments() {
  const db: any = openDb();
  return await execSql(db, 'SELECT * FROM appointments ORDER BY date DESC');
}

export async function addAppointment(appt: { patientId: number; title: string; notes?: string; date?: string; status?: string }) {
  const db: any = openDb();
  await execSql(db, 'INSERT INTO appointments (patientId, title, notes, date, status) VALUES (?, ?, ?, ?, ?)', [
    appt.patientId,
    appt.title,
    appt.notes || '',
    appt.date || new Date().toISOString(),
    appt.status || 'upcoming',
  ]);
  return await getAppointments();
}

export default {
  initDB,
  getPatients,
  addPatient,
  getAppointments,
  addAppointment,
};
