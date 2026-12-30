import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {getCliClient} from 'sanity/cli'
import {education, experience} from '../../portfolio-daniel/data/experience'

async function migrate() {
  const client = getCliClient({apiVersion: '2026-09-08'}).withConfig({
    useCdn: false, perspective: 'raw',
  })
  const {projectId, dataset, token} = client.config()
  assert(projectId === 'mje4xcs4' && dataset === 'production', 'Unexpected project or dataset')
  assert(token, 'Run sanity login and use --with-user-token')
  const filename = 'CV_DANIEL_FEBRIAN_EW.pdf'
  const pdf = readFileSync('../portfolio-daniel/public/cv/' + filename)
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-')
  const sha1 = createHash('sha1').update(pdf).digest('hex')
  const jobs = experience.map(({id, highlights, ...job}) => {
    assert(highlights[0] && job.stack.length && job.company && job.role)
    return {...job, _type: 'job', _key: id, summary: highlights[0], highlights: highlights.slice(1)}
  })
  assert(jobs.length && new Set(jobs.map(job => job._key)).size === jobs.length)
  const history = {_id: 'experience', _type: 'experience', jobs, education: {...education, startYear: '2021'}}
  const existing = await client.fetch<string[]>(
    '*[_type in ["experience","resume"] || _id in ["resume","experience","drafts.resume","drafts.experience"]]._id',
  )
  const verify = async () => {
    const stored = await client.fetch(
      '{"work":*[_id=="experience"][0]{_id,_type,jobs,education},"pdf":*[_id=="resume"][0].pdf.asset->{sha1hash,mimeType,size}}',
    )
    assert.deepEqual(stored.work, history)
    assert.deepEqual(stored.pdf, {sha1hash: sha1, mimeType: 'application/pdf', size: pdf.length})
    console.log('Verified CV and all work and education fields.')
  }
  if (existing.length) {
    console.log('Existing documents found. Verifying without writing.', existing)
    return verify()
  }
  const prior = await client.fetch<string | null>(
    '*[_type=="sanity.fileAsset" && sha1hash==$sha1][0]._id', {sha1},
  )
  console.log({projectId, dataset, jobs: jobs.length, pdfBytes: pdf.length, reuseAsset: Boolean(prior)})
  if (!process.argv.includes('--publish')) return
  const assetId = prior ?? (await client.assets.upload('file', pdf, {
    filename, contentType: 'application/pdf',
  }))._id
  const resume = {
    _id: 'resume', _type: 'resume',
    pdf: {_type: 'file', asset: {_type: 'reference', _ref: assetId}},
  }
  await client.transaction().create(resume).create(history).commit({visibility: 'sync'})
  await verify()
}

migrate().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
