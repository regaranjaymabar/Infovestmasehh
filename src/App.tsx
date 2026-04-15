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

  const collapseItem = [
    {
      title: "Apa itu Infokan?",
      description: "Invofest (Informatics Vocational Festival) adalah festival tahunan yang bertujuan untuk menginspirasi dan memberdayakan generasi muda Indonesia dalam menghadapi era digital.",
    },
    {
      title: "Kapan dan di mana Invofest akan diselenggarakan?",
      description: "Invofest akan diselenggarakan pada tanggal 15-17 November 2024 di Jakarta Convention Center (JCC), Jakarta, Indonesia.",
    },
    {
      title: "Apakah ada biaya pendaftaran di INVOFEST?",
      description: "Semua kegiatan dipastikan berbayar ya teman-teman.",
    },
    {
      title: "Bagaimana saya mengetahui pemenang kompetisi?",
      description: "Pemenang akan diinformasikan melalui media sosial instagram dari invofest @invofest_harkatnegeri.",
    },
    {
      title: "Apa yang didapat pemenang dalam kompetisi?",
      description: "Pemenang kompetisi akan mendapatkan hadiah trophy, uang pembinaan, dan e-sertifikat.",
    },
    {
      title: "Bagaimana cara mendaftar event?",
      description: "Buka https://www.invofest-harkatnegeri.com lalu pergi ke halaman event yang anda ingin ikuti atau scroll kebagian bawah halaman beranda.",
    },
  ];

  const cardItems = [
    {
      title: "IT Seminar",
      description: "Seminar nasional ini membahas “Human-AI Integration: Merancang Arsitektur Kolaboratif, Bukan Kompetitif”.",
    },
    {
      title: "IT Talkshow",
      description: "Talkshow “Humanizing Technology: Kolaborasi Manusia dan AI di Masa Depan”.",
    },
    {
      title: "IT Competition",
      description: "Kompetisi “From Creation to Innovation” mengajak generasi muda untuk mengembangkan inovasi.",
    },
    {
      title: "IT Workshop",
      description: "Workshop 'AI for a Sustainable Future' membekali Gen Z dengan keterampilan praktis AI.",
    },
  ];

  return (
    <>
      <Header />

      <div className='max-w-7xl mx-auto px-6 py-2'>
        <section id='hero' className='py-10 flex flex-col md:flex-row gap-10 justify-between items-center'>
          <div className='w-full md:w-2/3 flex flex-col gap-6'>
            <img src="https://www.invofest-harkatnegeri.com/assets/text-image.png" alt="" className='w-96' />
            <p className='text-sm md:text-base lg:text-[1.35rem] text-slate-600'>
              Invofest (Informatics Vocational Festival) adalah festival tahunan. <b>“Beyond Limits, Beyond Intelligence”</b>.
            </p>
            <div className='flex gap-3'>
              <Button label="Info Selengkapnya" variant="primary" />
              <Button label="Hubungi Panitia" variant="secondary" />
            </div>
          </div>
          <div className='w-full md:w-1/3'>
            <img src="https://www.invofest-harkatnegeri.com/assets/Maskot-Hero.png" alt="" />
          </div>
        </section>

        <section id='cards' className='py-20'>
          <h1 className='text-5xl mb-6 font-semibold'>Tentang dikasih info maseh</h1>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-10 px-3'>
            {cardItems.map((item, index) => (
              <CardProduct key={index} className='w-full flex flex-col h-full'>
                <h3 className='text-2xl text-red-500 mb-4 font-bold'>{item.title}</h3>
                <p>{item.description}</p>
                <Button label='Info Selengkapnya' variant='primary' className='mt-auto' />
              </CardProduct>
            ))}
          </div>
        </section>

        <section id='speaker' className='py-24'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-10 px-3 w-full'>
            {speakers.map((speaker, index) => (
              <SpeakerCard key={index} name={speaker.name} role={speaker.role} imageUrl={speaker.imageUrl} />
            ))}
          </div>
        </section>
        <section className='py-10 flex flex-col gap-24'>
          <h2 className="text-4xl font-bold text-center">Event Utama</h2>

          <div className='flex flex-col md:flex-row gap-10 items-center'>
            <div className='w-full md:w-1/3'>
              <img src="https://www.invofest-harkatnegeri.com/assets/Maskot-Seminar.png" alt="Seminar" />
            </div>
            <div className='w-full md:w-2/3 flex flex-col gap-6'>
              <h1 className='text-5xl text-red-800 font-semibold'>IT Seminar</h1>
              <p className='text-sm md:text-base lg:text-[1.35rem]'>
                Seminar Nasional Teknologi Informasi ini mengangkat tema <b>"Human-AI Integration: Merancang Arsitektur Kolaboratif, Bukan Kompetitif.”</b> Mengupas tuntas bagaimana AI berfungsi sebagai mitra kreatif manusia.
              </p>
              <Button label="Daftar IT Seminar" variant="primary" className='w-fit' />
            </div>
          </div>

          <div className='flex flex-col md:flex-row-reverse gap-10 items-center'>
            <div className='w-full md:w-1/3'>
              <img src="https://www.invofest-harkatnegeri.com/assets/Maskot-Talkshow.png" alt="Talkshow" />
            </div>
            <div className='w-full md:w-2/3 flex flex-col gap-6'>
              <h1 className='text-5xl text-red-800 font-semibold'>IT Talkshow</h1>
              <p className='text-sm md:text-base lg:text-[1.35rem]'>
                Talkshow: “Humanizing Technology: Kolaborasi Manusia dan AI di Masa Depan.” Menggali empati, etika, dan kreativitas ke dalam inti pengembangan AI.
              </p>
              <Button label="Daftar IT Talkshow" variant="primary" className='w-fit' />
            </div>
          </div>

          <div className='flex flex-col md:flex-row gap-10 items-center'>
            <div className='w-full md:w-1/3'>
              <img src="https://www.invofest-harkatnegeri.com/assets/Maskot-Workshop.png" alt="Workshop" />
            </div>
            <div className='w-full md:w-2/3 flex flex-col gap-6'>
              <h1 className='text-5xl text-red-800 font-semibold'>IT Workshop</h1>
              <p className='text-sm md:text-base lg:text-[1.35rem]'>
                Workshop "AI for a Sustainable Future: The Role of Z Generation in the Digital Era” membekali Gen Z dengan keterampilan praktis AI.
              </p>
              <Button label="Daftar IT Workshop" variant="primary" className='w-fit' />
            </div>
          </div>

    
          <div className='bg-red-50 p-10 rounded-3xl flex flex-col md:flex-row-reverse gap-10 items-center'>
            <div className='w-full md:w-1/3'>
              <img src="https://www.invofest-harkatnegeri.com/assets/Maskot-Lomba.png" alt="Competition" />
            </div>
            <div className='w-full md:w-2/3 flex flex-col gap-6'>
              <h1 className='text-5xl text-red-800 font-semibold'>IT Competition</h1>
              <p className='text-sm md:text-base lg:text-[1.35rem]'>
                <b>"From Creation to Innovation"</b> adalah ajang menantang talenta digital untuk menciptakan solusi berdampak dan berkelanjutan.
              </p>
              <Button label="Daftar IT Competition" variant="primary" className='w-fit' />
            </div>
          </div>
        </section>
        
        <section id='collapse' className='py-24'>
          <div className='text-center mb-12'>
            <span className='text-xl font-bold text-gray-500'>FAQ</span>
            <h1 className='text-4xl font-bold'>Punya Pertanyaan?</h1>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 px-3'>
            {collapseItem.map((item, index) => (
              <Collaps key={index} title={item.title} description={item.description} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default App;