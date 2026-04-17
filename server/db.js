const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'database.json');

const defaultData = {
  users: [],
  jobs: [],
  applications: []
};

function readDB() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading DB:', err.message);
  }
  return { ...defaultData };
}

function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error writing DB:', err.message);
  }
}

const db = {
  users: {
    findOne: async (query) => {
      const data = readDB();
      return data.users.find(u => 
        Object.keys(query).every(key => u[key] === query[key])
      ) || null;
    },
    findById: async (id) => {
      const data = readDB();
      return data.users.find(u => u._id === id) || null;
    },
    find: async () => {
      return readDB().users;
    },
    create: async (user) => {
      const data = readDB();
      user._id = Date.now().toString();
      user.createdAt = new Date().toISOString();
      data.users.push(user);
      writeDB(data);
      return user;
    },
    findByIdAndUpdate: async (id, update) => {
      const data = readDB();
      const idx = data.users.findIndex(u => u._id === id);
      if (idx >= 0) {
        data.users[idx] = { ...data.users[idx], ...update };
        writeDB(data);
        return data.users[idx];
      }
      return null;
    },
    findByIdAndDelete: async (id) => {
      const data = readDB();
      data.users = data.users.filter(u => u._id !== id);
      writeDB(data);
    }
  },
  
  jobs: {
    find: async (query = {}) => {
      const data = readDB();
      let jobs = data.jobs;
      if (query.$or) {
        jobs = jobs.filter(j => 
          query.$or.some(cond => 
            Object.keys(cond).every(key => {
              const val = cond[key];
              if (key === 'title') return j.title?.toLowerCase().includes(val.toLowerCase());
              if (key === 'company') return j.company?.toLowerCase().includes(val.toLowerCase());
              return false;
            })
          )
        );
      }
      if (query.location) {
        jobs = jobs.filter(j => 
          j.location?.toLowerCase().includes(query.location.toLowerCase())
        );
      }
      if (query.postedBy) {
        jobs = jobs.filter(j => j.postedBy === query.postedBy);
      }
      return jobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    findById: async (id) => {
      const data = readDB();
      return data.jobs.find(j => j._id === id) || null;
    },
    create: async (job) => {
      const data = readDB();
      job._id = Date.now().toString();
      job.createdAt = new Date().toISOString();
      data.jobs.push(job);
      writeDB(data);
      return job;
    },
    findByIdAndDelete: async (id) => {
      const data = readDB();
      data.jobs = data.jobs.filter(j => j._id !== id);
      writeDB(data);
    },
    countDocuments: async (query = {}) => {
      const data = readDB();
      return data.jobs.filter(j => {
        if (query.postedBy && j.postedBy !== query.postedBy) return false;
        return true;
      }).length;
    }
  },
  
  applications: {
    find: async (query = {}) => {
      const data = readDB();
      let apps = data.applications;
      if (query.userId) {
        apps = apps.filter(a => a.userId === query.userId);
      }
      if (query.jobId) {
        apps = apps.filter(a => a.jobId === query.jobId);
      }
      return apps.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    create: async (app) => {
      const data = readDB();
      const exists = data.applications.some(a => 
        a.userId === app.userId && a.jobId === app.jobId
      );
      if (exists) {
        throw new Error('Already applied');
      }
      app._id = Date.now().toString();
      app.status = 'pending';
      app.createdAt = new Date().toISOString();
      data.applications.push(app);
      writeDB(data);
      return app;
    },
    findById: async (id) => {
      const data = readDB();
      return data.applications.find(a => a._id === id) || null;
    },
    findByIdAndUpdate: async (id, update) => {
      const data = readDB();
      const idx = data.applications.findIndex(a => a._id === id);
      if (idx >= 0) {
        data.applications[idx] = { ...data.applications[idx], ...update };
        writeDB(data);
        return data.applications[idx];
      }
      return null;
    },
    countDocuments: async (query = {}) => {
      const data = readDB();
      let count = data.applications.length;
      if (query.userId) {
        count = data.applications.filter(a => a.userId === query.userId).length;
      }
      return count;
    }
  }
};

module.exports = db;
module.exports.defaultData = defaultData;