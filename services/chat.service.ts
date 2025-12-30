import type { User } from '@/types/auth';

// Lazy import Firebase service to prevent Metro from resolving Firebase at bundle time
let getFirestoreInstance: any = null;

const loadFirebaseService = () => {
  if (!getFirestoreInstance) {
    try {
      const firebaseService = eval('require')('./firebase.service');
      getFirestoreInstance = firebaseService.getFirestoreInstance;
    } catch (error: any) {
      console.warn('⚠️ Firebase service could not be loaded:', error?.message || error);
    }
  }
  return getFirestoreInstance;
};

// Lazy load Firebase Firestore functions
let firestoreFunctionsLoaded = false;
let collection: any;
let addDoc: any;
let query: any;
let orderBy: any;
let onSnapshot: any;
let Timestamp: any;
let QuerySnapshot: any;
let DocumentData: any;

const loadFirestoreFunctions = () => {
  if (firestoreFunctionsLoaded) return;
  
  try {
    // Use eval to avoid Metro bundler static analysis
    const firestore = eval('require')('firebase/firestore');
    collection = firestore.collection;
    addDoc = firestore.addDoc;
    query = firestore.query;
    orderBy = firestore.orderBy;
    onSnapshot = firestore.onSnapshot;
    Timestamp = firestore.Timestamp;
    QuerySnapshot = firestore.QuerySnapshot;
    DocumentData = firestore.DocumentData;
    firestoreFunctionsLoaded = true;
  } catch (error: any) {
    console.warn('⚠️ Firebase Firestore functions could not be loaded:', error?.message || error);
    firestoreFunctionsLoaded = false;
  }
};

export interface ChatMessage {
  id: string;
  text: string;
  userId: string;
  userName: string;
  userEmail: string;
  timestamp: Date;
  isSent: boolean; // true if sent by current user
}

class ChatService {
  private db: any = null;
  private messagesCollection = 'messages';
  private unsubscribe: (() => void) | null = null;

  // Lazy load Firestore instance
  private getDb() {
    if (!this.db) {
      try {
        const getFirestore = loadFirebaseService();
        if (getFirestore) {
          this.db = getFirestore();
        } else {
          this.db = {};
        }
      } catch (error) {
        console.warn('⚠️ Could not get Firestore instance:', error);
        this.db = {};
      }
    }
    return this.db;
  }

  /**
   * Send a message to the chat
   */
  async sendMessage(text: string, user: User): Promise<void> {
    try {
      const db = this.getDb();
      
      // Check if Firebase is properly initialized
      if (!db || typeof db === 'object' && Object.keys(db).length === 0) {
        console.warn('⚠️ Firebase not initialized, using mock mode');
        return;
      }

      // Load Firestore functions if needed
      loadFirestoreFunctions();
      
      if (!firestoreFunctionsLoaded || !collection || !addDoc || !Timestamp) {
        console.warn('⚠️ Firebase Firestore functions not available');
        return;
      }

      await addDoc(collection(db, this.messagesCollection), {
        text: text.trim(),
        userId: user.id,
        userName: user.name || 'Anonymous',
        userEmail: user.email,
        timestamp: Timestamp.now(),
      });
    } catch (error) {
      console.error('Error sending message:', error);
      throw new Error('Failed to send message');
    }
  }

  /**
   * Subscribe to messages and get real-time updates
   */
  subscribeToMessages(
    currentUserId: string,
    callback: (messages: ChatMessage[]) => void
  ): () => void {
    try {
      const db = this.getDb();
      
      // Check if Firebase is properly initialized
      if (!db || typeof db === 'object' && Object.keys(db).length === 0) {
        console.warn('⚠️ Firebase not initialized, using mock mode');
        // Call callback with empty array immediately so UI shows empty state
        setTimeout(() => callback([]), 100);
        // Return mock unsubscribe function
        return () => {};
      }

      // Load Firestore functions if needed
      loadFirestoreFunctions();
      
      if (!firestoreFunctionsLoaded || !collection || !query || !orderBy || !onSnapshot) {
        console.warn('⚠️ Firebase Firestore functions not available');
        setTimeout(() => callback([]), 100);
        return () => {};
      }

      const q = query(
        collection(db, this.messagesCollection),
        orderBy('timestamp', 'asc')
      );

      this.unsubscribe = onSnapshot(
        q,
        (snapshot: QuerySnapshot<DocumentData>) => {
          const messages: ChatMessage[] = snapshot.docs.map((doc) => {
            const data = doc.data();
            return {
              id: doc.id,
              text: data.text || '',
              userId: data.userId || '',
              userName: data.userName || 'Anonymous',
              userEmail: data.userEmail || '',
              timestamp: data.timestamp?.toDate() || new Date(),
              isSent: data.userId === currentUserId,
            };
          });
          callback(messages);
        },
        (error) => {
          console.error('Error subscribing to messages:', error);
          callback([]);
        }
      );

      return () => {
        if (this.unsubscribe) {
          this.unsubscribe();
          this.unsubscribe = null;
        }
      };
    } catch (error) {
      console.error('Error setting up message subscription:', error);
      return () => {};
    }
  }

  /**
   * Unsubscribe from messages
   */
  unsubscribeFromMessages(): void {
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null;
    }
  }
}

export const chatService = new ChatService();

