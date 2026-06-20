import mongoose from 'mongoose';

/**
 * Establishes a connection to MongoDB using the URI provided in the
 * environment. Exits the process on failure so the app never runs in a
 * half-initialised state.
 */
export async function connectDB(uri: string): Promise<void> {
  try {
    await mongoose.connect(uri);
    console.log('✓ MongoDB connected');
  } catch (err) {
    console.error('✗ MongoDB connection error:', err);
    process.exit(1);
  }
}
