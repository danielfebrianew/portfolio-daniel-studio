const id = process.env.SANITY_STUDIO_PROJECT_ID
const name = process.env.SANITY_STUDIO_DATASET

if (!id || !name) {
  throw new Error('Set SANITY_STUDIO_PROJECT_ID and SANITY_STUDIO_DATASET in .env.local')
}

export const projectId = id
export const dataset = name
