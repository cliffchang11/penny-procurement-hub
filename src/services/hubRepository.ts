import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { INITIAL_ARTICLES, INITIAL_GLOSSARY, INITIAL_STAR_CASES } from '../data/seedData';
import type { Article, GlossaryTerm, HubData, StarCase } from '../types/hub';
import { db } from './firebaseConfig';

export interface HubRepository {
  loadHubData(uid: string): Promise<HubData>;
  saveArticle(uid: string, article: Article): Promise<void>;
  deleteArticle(uid: string, id: string): Promise<void>;
  saveGlossaryTerm(uid: string, term: GlossaryTerm): Promise<void>;
  deleteGlossaryTerm(uid: string, id: string): Promise<void>;
  saveStarCase(uid: string, starCase: StarCase): Promise<void>;
  deleteStarCase(uid: string, id: string): Promise<void>;
}

const DEMO_STORAGE_PREFIX = 'penny_procurement_hub_v1_';

export class LocalDemoHubRepository implements HubRepository {
  private getKey(uid: string) {
    return `${DEMO_STORAGE_PREFIX}${uid}`;
  }

  private readRaw(uid: string): HubData | null {
    const raw = localStorage.getItem(this.getKey(uid));
    if (!raw) return null;
    try {
      return JSON.parse(raw) as HubData;
    } catch {
      return null;
    }
  }

  private writeRaw(uid: string, data: HubData) {
    localStorage.setItem(this.getKey(uid), JSON.stringify(data));
  }

  async loadHubData(uid: string): Promise<HubData> {
    const existing = this.readRaw(uid);
    if (existing && existing.seeded) {
      return existing;
    }

    const seededData: HubData = {
      articles: INITIAL_ARTICLES.map((a) => ({ ...a })),
      glossary: INITIAL_GLOSSARY.map((g) => ({ ...g })),
      starCases: INITIAL_STAR_CASES.map((s) => ({ ...s })),
      seeded: true,
    };
    this.writeRaw(uid, seededData);
    return seededData;
  }

  async saveArticle(uid: string, article: Article): Promise<void> {
    const data = await this.loadHubData(uid);
    const idx = data.articles.findIndex((a) => a.id === article.id);
    if (idx >= 0) {
      data.articles[idx] = article;
    } else {
      data.articles.unshift(article);
    }
    this.writeRaw(uid, data);
  }

  async deleteArticle(uid: string, id: string): Promise<void> {
    const data = await this.loadHubData(uid);
    data.articles = data.articles.filter((a) => a.id !== id);
    this.writeRaw(uid, data);
  }

  async saveGlossaryTerm(uid: string, term: GlossaryTerm): Promise<void> {
    const data = await this.loadHubData(uid);
    const idx = data.glossary.findIndex((g) => g.id === term.id);
    if (idx >= 0) {
      data.glossary[idx] = term;
    } else {
      data.glossary.unshift(term);
    }
    this.writeRaw(uid, data);
  }

  async deleteGlossaryTerm(uid: string, id: string): Promise<void> {
    const data = await this.loadHubData(uid);
    data.glossary = data.glossary.filter((g) => g.id !== id);
    this.writeRaw(uid, data);
  }

  async saveStarCase(uid: string, starCase: StarCase): Promise<void> {
    const data = await this.loadHubData(uid);
    const idx = data.starCases.findIndex((s) => s.id === starCase.id);
    if (idx >= 0) {
      data.starCases[idx] = starCase;
    } else {
      data.starCases.unshift(starCase);
    }
    this.writeRaw(uid, data);
  }

  async deleteStarCase(uid: string, id: string): Promise<void> {
    const data = await this.loadHubData(uid);
    data.starCases = data.starCases.filter((s) => s.id !== id);
    this.writeRaw(uid, data);
  }
}

export class FirestoreHubRepository implements HubRepository {
  private ensureDb() {
    if (!db) throw new Error('Firestore 尚未初始化');
    return db;
  }

  async loadHubData(uid: string): Promise<HubData> {
    const firestore = this.ensureDb();
    const metaRef = doc(firestore, 'users', uid, 'meta', 'profile');
    const metaSnap = await getDoc(metaRef);

    if (!metaSnap.exists() || !metaSnap.data()?.seeded) {
      const batch = writeBatch(firestore);
      for (const article of INITIAL_ARTICLES) {
        batch.set(doc(firestore, 'users', uid, 'articles', article.id), article);
      }
      for (const term of INITIAL_GLOSSARY) {
        batch.set(doc(firestore, 'users', uid, 'glossary', term.id), term);
      }
      for (const starCase of INITIAL_STAR_CASES) {
        batch.set(doc(firestore, 'users', uid, 'starCases', starCase.id), starCase);
      }
      batch.set(metaRef, { seeded: true, seededAt: new Date().toISOString() }, { merge: true });
      await batch.commit();

      return {
        articles: INITIAL_ARTICLES.map((a) => ({ ...a })),
        glossary: INITIAL_GLOSSARY.map((g) => ({ ...g })),
        starCases: INITIAL_STAR_CASES.map((s) => ({ ...s })),
        seeded: true,
      };
    }

    const [articlesSnap, glossarySnap, starSnap] = await Promise.all([
      getDocs(collection(firestore, 'users', uid, 'articles')),
      getDocs(collection(firestore, 'users', uid, 'glossary')),
      getDocs(collection(firestore, 'users', uid, 'starCases')),
    ]);

    return {
      articles: articlesSnap.docs
        .map((d) => d.data() as Article)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
      glossary: glossarySnap.docs
        .map((d) => d.data() as GlossaryTerm)
        .sort((a, b) => a.termEn.localeCompare(b.termEn)),
      starCases: starSnap.docs
        .map((d) => d.data() as StarCase)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
      seeded: true,
    };
  }

  async saveArticle(uid: string, article: Article): Promise<void> {
    const firestore = this.ensureDb();
    await setDoc(doc(firestore, 'users', uid, 'articles', article.id), article);
  }

  async deleteArticle(uid: string, id: string): Promise<void> {
    const firestore = this.ensureDb();
    await deleteDoc(doc(firestore, 'users', uid, 'articles', id));
  }

  async saveGlossaryTerm(uid: string, term: GlossaryTerm): Promise<void> {
    const firestore = this.ensureDb();
    await setDoc(doc(firestore, 'users', uid, 'glossary', term.id), term);
  }

  async deleteGlossaryTerm(uid: string, id: string): Promise<void> {
    const firestore = this.ensureDb();
    await deleteDoc(doc(firestore, 'users', uid, 'glossary', id));
  }

  async saveStarCase(uid: string, starCase: StarCase): Promise<void> {
    const firestore = this.ensureDb();
    await setDoc(doc(firestore, 'users', uid, 'starCases', starCase.id), starCase);
  }

  async deleteStarCase(uid: string, id: string): Promise<void> {
    const firestore = this.ensureDb();
    await deleteDoc(doc(firestore, 'users', uid, 'starCases', id));
  }
}

