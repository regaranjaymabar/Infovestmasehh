import './App.css'
import Header from './components/Header';
import Button from './components/Button';
import SpeakerCard from './components/SpeakerCard';
import Collaps from './components/Collaps';
import CardProduct from './components/CardProduct'; 

function App() {
  const speakers = [
    {
      name: "Regar uhuy",
      role: "Ba warung Bu Vidha",
      imageUrl: "https://www.biografiku.com/wp-content/uploads/2011/11/leonardo-dicaprio-8353-819x1024.jpg"
    },
    {
      name: "Ambadis kerasukan Hi res",
      role: "Bakul iem",
      imageUrl: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/99/MTA-182880034/no-brand_no-brand_full05.jpg"
    },
    {
      name: "Isal jemping",
      role: "Penyebab besar tragedi molotov PUBG",
      imageUrl: "https://images.stockx.com/images/Pop-Mart-Labubu-The-Monsters-Tasty-Macarons-Toffee-Vinyl-Plush-Pendant-Product.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1754416898"
    },
  ];

  const cardItems = [
    {
      title: "IT Seminar",
      description: "Seminar nasional ini membahas “Human-AI Integration: Merancang Arsitektur Kolaboratif, Bukan Kompetitif”"
    },
    {
      title: "IT Talkshow",
      description: "Talkshow “Humanizing Technology: Kolaborasi Manusia dan AI di Masa Depan” membahas peran manusia."
    },
    {
      title: "IT Competition",
      description: "Kompetisi “From Creation to Innovation” mengajak generasi muda untuk mengembangkan inovasi."
    },
    {
      title: "IT Workshop",
      description: "Workshop membekali Gen Z dengan keterampilan praktis AI untuk solusi berkelanjutan."
    },
  ];

  const collapseItem = [
    {
      title: "Apa itu Infokan?",
      description: "Invofest adalah festival tahunan yang bertujuan untuk menginspirasi generasi muda."
    },
    // ... item lainnya (tetap sama seperti kodemu)
  ];

  return (
    <>
      <Header />
      <div className='max-w-7xl mx-auto px-6 py-2'>
        
        {/* SECTION CARDS */}
        <section id='cards' className="py-20">
          <div className='w-full'>
            <h1 className='text-5xl mb-6 font-semibold'>Tentang dikasih info maseh</h1>
            <p className='text-sm md:text-base lg:text-[1.35rem] text-slate-600'> {/* Perbaikan md:text-base */}
              Invofest 2025 menghadirkan berbagai kegiatan menarik seperti kompetisi IT, workshop IT, dan seminar.
            </p>
            
            <div className='grid grid-cols-1 md:grid-cols-4 gap-10 px-3 py-24'>
              {cardItems.map((item, index) => (
                <CardProduct
                  key={index}
                  className='w-full flex flex-col h-full'
                >
                  <h3 className='text-2xl text-red-500 mb-4 font-bold'>{item.title}</h3>
                  <p className="text-gray-700 mb-6">{item.description}</p>
                  <Button
                    label='Info Selengkapnya'
                    variant='primary'
                    className='mt-auto'
                  />
                </CardProduct>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION SPEAKERS */}
        <section id='speaker' className='py-24'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-10 px-3 w-full'>
            {speakers.map((speaker, index) => (
              <SpeakerCard
                key={index}
                name={speaker.name}
                role={speaker.role}
                imageUrl={speaker.imageUrl}
              />
            ))}
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id='collapse' className='py-24'>
          <div className='text-center mb-12'>
            <span className='text-xl font-bold text-gray-500'>FAQ</span>
            <h1 className='text-4xl font-bold'>Punya Pertanyaan? Lihat <span className='text-red-900'>Disini</span></h1>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 px-3'>
            {collapseItem.map((item, index) => (
              <Collaps
                key={index}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default App;