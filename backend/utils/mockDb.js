const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function generateObjectId() {
  return Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
}

function readData(fileName) {
  const filePath = path.join(DATA_DIR, fileName);
  if (!fs.existsSync(filePath)) {
    if (fileName === 'products.json') {
      const { products } = require('./seedData');
      const now = new Date().toISOString();
      const docs = products.map(p => ({
        ...p,
        _id: generateObjectId(),
        createdAt: now,
        updatedAt: now
      }));
      writeData(fileName, docs);
    } else if (fileName === 'users.json') {
      const { users } = require('./seedData');
      const now = new Date().toISOString();
      const docs = users.map(u => {
        const salt = bcrypt.genSaltSync(10);
        const password = bcrypt.hashSync(u.password, salt);
        return {
          ...u,
          password,
          _id: generateObjectId(),
          createdAt: now,
          updatedAt: now
        };
      });
      writeData(fileName, docs);
    } else if (fileName === 'settings.json') {
      const now = new Date().toISOString();
      writeData(fileName, [{
        _id: generateObjectId(),
        footerDescription: 'Crafting 100% pure, wood-pressed oils using traditional stone and wooden ghani techniques. Health, purity, and heritage in every drop.',
        footerAddress: '123 Ghani Street, Gandhipuram, Coimbatore, Tamil Nadu, 641001',
        footerPhone: '+91 98765 43210',
        footerEmail: 'support@trinityorganics.in',
        instagramLink: 'https://www.instagram.com/trinityorganics7?igsh=N3E4enJ4eGhoYzFm',
        facebookLink: 'https://www.facebook.com/trinityorganics7',
        googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.326848039327!2d76.96342131480282!3d11.01394799216053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f94b157%3A0x7d6a59bc8bfbf0e2!2sGandhipuram%2C%20Coimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1687440000000!5m2!1sen!2sin',
        promoBannerText: 'Welcome to Trinity Organics! Get 10% off your first purchase.',
        promoBannerEnabled: false,
        metaPixelId: '',
        socialLinks: [
          { platform: 'Instagram', url: 'https://www.instagram.com/trinityorganics7?igsh=N3E4enJ4eGhoYzFm' },
          { platform: 'Facebook', url: 'https://www.facebook.com/trinityorganics7' }
        ],
        navLinks: [
          { label: 'Home', path: '/' },
          { label: 'Shop Oils', path: '/shop' },
          { label: 'About Us', path: '/about' },
          { label: 'Contact', path: '/contact' },
          { label: 'Collaborate', path: '/collaborate' }
        ],
        footerLinks: [
          { label: 'Home', path: '/' },
          { label: 'About Us', path: '/about' },
          { label: 'Contact Support', path: '/contact' }
        ],
        createdAt: now,
        updatedAt: now
      }]);
    } else {
      writeData(fileName, []);
    }
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeData(fileName, data) {
  const filePath = path.join(DATA_DIR, fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

class BaseMockModel {
  constructor(data, fileName, modelName) {
    Object.assign(this, data);
    this._fileName = fileName;
    this._modelName = modelName;
    if (!this._id && !this.id) {
      this._id = generateObjectId();
    }
  }

  get id() {
    return this._id;
  }

  async save() {
    const list = readData(this._fileName);
    const index = list.findIndex(item => item._id === this._id);

    const dataToSave = {};
    for (const key of Object.keys(this)) {
      if (!key.startsWith('_')) {
        dataToSave[key] = this[key];
      }
    }
    dataToSave._id = this._id;

    if (this._modelName === 'User' && this.password && (!this.password.startsWith('$2a$') && !this.password.startsWith('$2b$'))) {
      const salt = await bcrypt.genSalt(10);
      dataToSave.password = await bcrypt.hash(this.password, salt);
      this.password = dataToSave.password;
    }

    const now = new Date().toISOString();
    if (index >= 0) {
      dataToSave.updatedAt = now;
      dataToSave.createdAt = list[index].createdAt || now;
      list[index] = dataToSave;
    } else {
      dataToSave.createdAt = now;
      dataToSave.updatedAt = now;
      list.push(dataToSave);
    }

    writeData(this._fileName, list);
    return this;
  }
}

function createMockModel(modelName, fileName) {
  class MockModel extends BaseMockModel {
    constructor(data) {
      super(data, fileName, modelName);
    }

    async matchPassword(enteredPassword) {
      return await bcrypt.compare(enteredPassword, this.password);
    }
  }

  MockModel.find = function(query = {}) {
    const list = readData(fileName);
    let results = list.filter(item => {
      for (const [key, value] of Object.entries(query)) {
        if (key === '$or') {
          const matchOr = value.some(subQuery => {
            const [subKey, subVal] = Object.entries(subQuery)[0];
            const itemVal = item[subKey] || '';
            if (subVal && subVal.$regex) {
              const regex = new RegExp(subVal.$regex, subVal.$options || 'i');
              return regex.test(itemVal);
            }
            return itemVal === subVal;
          });
          if (!matchOr) return false;
          continue;
        }
        if (key === 'price' && typeof value === 'object') {
          const itemVal = item[key];
          if (value.$gte !== undefined && itemVal < value.$gte) return false;
          if (value.$lte !== undefined && itemVal > value.$lte) return false;
          continue;
        }
        if (item[key] !== value) return false;
      }
      return true;
    });

    const queryObj = {
      sort(sortOption) {
        if (sortOption.price) {
          results.sort((a, b) => (a.price - b.price) * sortOption.price);
        } else if (sortOption.createdAt) {
          results.sort((a, b) => (new Date(b.createdAt) - new Date(a.createdAt)));
        }
        return this;
      },
      then(resolve) {
        resolve(results.map(r => new MockModel(r)));
      }
    };
    return queryObj;
  };

  MockModel.findOne = function(query = {}) {
    const list = readData(fileName);
    const found = list.find(item => {
      for (const [key, value] of Object.entries(query)) {
        if (item[key] !== value) return false;
      }
      return true;
    });
    const doc = found ? new MockModel(found) : null;
    return {
      select(fields) {
        if (doc && fields === '-password') {
          delete doc.password;
        }
        return doc;
      },
      then(resolve) {
        resolve(doc);
      }
    };
  };

  MockModel.findById = function(id) {
    const list = readData(fileName);
    const found = list.find(item => item._id === id);
    const doc = found ? new MockModel(found) : null;
    return {
      select(fields) {
        if (doc && fields === '-password') {
          delete doc.password;
        }
        return doc;
      },
      then(resolve) {
        resolve(doc);
      }
    };
  };

  MockModel.create = async function(data) {
    const newDoc = new MockModel(data);
    await newDoc.save();
    return newDoc;
  };

  MockModel.findByIdAndDelete = async function(id) {
    const list = readData(fileName);
    const index = list.findIndex(item => item._id === id);
    if (index >= 0) {
      const removed = list.splice(index, 1)[0];
      writeData(fileName, list);
      return new MockModel(removed);
    }
    return null;
  };

  MockModel.deleteMany = async function(query = {}) {
    if (Object.keys(query).length === 0) {
      writeData(fileName, []);
    } else {
      const list = readData(fileName);
      const filtered = list.filter(item => {
        for (const [key, value] of Object.entries(query)) {
          if (item[key] === value) return false;
        }
        return true;
      });
      writeData(fileName, filtered);
    }
    return { deletedCount: 0 };
  };

  MockModel.insertMany = async function(arr) {
    const list = readData(fileName);
    const createdDocs = arr.map(data => {
      const doc = new MockModel(data);
      list.push({ ...doc, _id: doc._id });
      return doc;
    });
    writeData(fileName, list);
    return createdDocs;
  };

  return MockModel;
}

const Product = createMockModel('Product', 'products.json');
const User = createMockModel('User', 'users.json');
const Order = createMockModel('Order', 'orders.json');
const Settings = createMockModel('Settings', 'settings.json');
const Collab = createMockModel('Collab', 'collabs.json');

module.exports = {
  Product,
  User,
  Order,
  Settings,
  Collab
};
