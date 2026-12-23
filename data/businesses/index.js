// data/businesses/index.js
// ─────────────────────────────────────────────────────
// The central registry of all businesses on BitBite.
//
// HOW IT WORKS:
// Each business has a unique ID (e.g. 'kunafeconnoisseur').
// When a Vercel project deploys, it sets an environment
// variable NEXT_PUBLIC_BUSINESS_ID to that business's ID.
// This file maps that ID to the right config file.
//
// TO ADD A NEW BUSINESS:
// 1. Create a new config file in data/businesses/
//    (copy kunafeconnoisseur.js as a template)
// 2. Import it here
// 3. Add it to the BUSINESSES object below
// 4. On Vercel, set NEXT_PUBLIC_BUSINESS_ID to the new ID
//
// That's all you need to do. No other files change.
// ─────────────────────────────────────────────────────

import { business as kunafeConnoisseur } from './kunafeconnoisseur';
import { business as sizzlersFlameGrills } from './sizzlersflamegrills';

// Add new business imports here as you onboard them:
// import { business as sugarNSpice } from './sugarnspice';
// import { business as popupKitchen } from './popupkitchen';

// The registry — maps business IDs to their config objects.
// The key must exactly match the NEXT_PUBLIC_BUSINESS_ID
// environment variable set on Vercel.
const BUSINESSES = {
  kunafeconnoisseur: kunafeConnoisseur,
  sizzlersflamegrills: sizzlersFlameGrills,

  // Add new businesses here:
  // sugarnspice: sugarNSpice,
  // popupkitchen: popupKitchen,
};

// ─────────────────────────────────────────────────────
// getBusinessConfig
// ─────────────────────────────────────────────────────
// Returns the config for the current business.
// Reads NEXT_PUBLIC_BUSINESS_ID from the environment.
// Falls back to 'kunafeconnoisseur' in development
// if the env var is not set.
// ─────────────────────────────────────────────────────
export function getBusinessConfig() {
  // Read the business ID from the environment variable.
  // This is set differently per Vercel project.
  const businessId = process.env.NEXT_PUBLIC_BUSINESS_ID || 'kunafeconnoisseur';

  // Look up the config in the registry.
  const config = BUSINESSES[businessId];

  // If no config is found, throw a clear error so you
  // know exactly what went wrong during development.
  if (!config) {
    throw new Error(
      `BitBite: No business config found for ID "${businessId}". ` +
      `Check that NEXT_PUBLIC_BUSINESS_ID matches a key in BUSINESSES ` +
      `and that the config is imported in data/businesses/index.js`
    );
  }

  return config;
}