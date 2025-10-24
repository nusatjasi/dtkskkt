import { db } from '@/lib/db'

async function createSampleData() {
  try {
    // Check if kecamatan already exists
    const existingKecamatan = await db.kecamatan.findFirst({
      where: { nama: 'TANIMBAR SELATAN' }
    })

    if (existingKecamatan) {
      console.log('Sample data already exists')
      return
    }

    // Create sample kecamatan
    const kecamatan1 = await db.kecamatan.create({
      data: {
        nama: 'TANIMBAR SELATAN',
        deskripsi: 'Kecamatan Tanimbar Selatan',
        status: 'Aktif'
      }
    })

    const kecamatan2 = await db.kecamatan.create({
      data: {
        nama: 'SELARU', 
        deskripsi: 'Kecamatan Selaru',
        status: 'Aktif'
      }
    })

    // Create sample desa for TANIMBAR SELATAN
    const desaList = [
      { nama: 'OLILIT LAMA', kelurahan: 'SAUMLAKI' },
      { nama: 'OLILIT BARU', kelurahan: 'SAUMLAKI' },
      { nama: 'SIFNANA', kelurahan: 'SAUMLAKI' },
      { nama: 'LAURAN', kelurahan: 'SAUMLAKI' },
      { nama: 'KABIARAT', kelurahan: 'SAUMLAKI' },
      { nama: 'ILNGEI', kelurahan: 'SAUMLAKI' },
      { nama: 'TUMBUR', kelurahan: 'SAUMLAKI' }
    ]

    for (const desa of desaList) {
      await db.desa.create({
        data: {
          nama: desa.nama,
          kelurahan: desa.kelurahan,
          kecamatanId: kecamatan1.id,
          status: 'Aktif'
        }
      })
    }

    console.log('Sample data created successfully')
    console.log(`Created 2 kecamatan and ${desaList.length} desa`)
  } catch (error) {
    console.error('Error creating sample data:', error)
  } finally {
    await db.$disconnect()
  }
}

createSampleData()