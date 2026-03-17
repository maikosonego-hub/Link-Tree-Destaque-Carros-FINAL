import React from 'react';
import { Shield, Wind, MoveHorizontal, Rocket, ChevronRight, ArrowRight, Zap, MessageCircle, Instagram, Facebook, Youtube, Mail } from 'lucide-react';

export default function App() {
  return (
    <div className="bg-carbon font-display min-h-screen text-white transition-colors duration-300 antialiased overflow-x-hidden">
      <div className="fixed inset-0 bg-black/40 pointer-events-none z-0"></div>
      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col items-center pb-20 border-x border-white/5 bg-black/20 shadow-2xl">
        
        {/* Header */}
        <header className="w-full flex flex-col items-center pt-12 pb-6 px-6 relative">
          <div className="absolute top-10 w-32 h-32 bg-primary/20 blur-3xl rounded-full pointer-events-none"></div>
          <div className="relative w-28 h-28 rounded-full bg-[#1a1a1a] shadow-2xl flex items-center justify-center p-1 mb-5 border border-primary/50 ring-4 ring-black/50">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden relative">
              <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMzMzMiLz4KPC9zdmc+')]"></div>
              <span className="text-white font-black text-4xl tracking-tighter z-10 italic">DC</span>
            </div>
          </div>
          <h1 className="text-3xl font-black uppercase tracking-widest text-center text-white drop-shadow-md italic">
            Destaque <span className="text-primary">Carros</span>
          </h1>
          <div className="h-0.5 w-16 bg-primary mt-2 mb-2"></div>
          <p className="text-xs text-gray-400 font-bold tracking-[0.2em] uppercase">Performance & Estilo</p>
        </header>

        {/* Marquee */}
        <div className="w-full bg-black/80 border-y border-primary/30 py-3 overflow-hidden mb-8 shadow-lg relative z-20 backdrop-blur-sm flex">
          <div className="flex animate-marquee whitespace-nowrap min-w-max">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 text-gray-300 font-bold uppercase text-xs tracking-wider px-4">
                <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" />Para-choques</span>
                <span className="text-primary/30 text-[10px]">•</span>
                <span className="flex items-center gap-2"><Wind className="w-4 h-4 text-primary" />Spoilers</span>
                <span className="text-primary/30 text-[10px]">•</span>
                <span className="flex items-center gap-2"><MoveHorizontal className="w-4 h-4 text-primary" />Saias Laterais</span>
                <span className="text-primary/30 text-[10px]">•</span>
                <span className="flex items-center gap-2"><Rocket className="w-4 h-4 text-primary" />Aerofólios</span>
                <span className="text-primary/30 text-[10px]">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Primary Action */}
        <div className="w-full px-5 mb-10">
          <a className="group relative w-full block rounded-xl overflow-hidden shadow-[0_0_20px_rgba(255,0,21,0.3)] hover:shadow-[0_0_30px_rgba(255,0,21,0.5)] transition-all duration-300 transform hover:-translate-y-1" href="#">
            <div className="absolute inset-0 bg-primary opacity-90 transition-opacity"></div>
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            <div className="relative w-full py-5 flex items-center justify-center gap-3 font-black text-xl uppercase tracking-wider text-white italic z-10 border border-white/20">
              <span>Acessar Loja</span>
              <ChevronRight className="w-5 h-5 mt-1 animate-pulse" />
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-30 group-hover:animate-shiny"></div>
            </div>
          </a>
        </div>

        {/* Categories */}
        <div className="w-full px-4 grid gap-5 mb-10">
          <CategoryCard 
            tag="Bodykits" 
            titleLine1="Linha"
            titleLine2="Lancer"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuDewUdb_z96NQ4t-53o4MK4Ee__TVBJz9cdQ9Fg8qJs-Ha_MSr8r_A1jwgUTYOu-XeMwwFeOvZWl-L2lhLUxSRvZ4TuTeSHFrESyvZ1gJF6xnVa25bX0jkeHXWHFJB-9zF0cJAZd881n1E3i4iiCiHzvVE_pBLVuMwSfqmxI5OqyvPwMO5Ix3dyKGYq90JOJOKSx4AvztzHY-XWHOrBvNEDxOiI0m9s0az0VGZTQKZAQbvLdZgWsET2RXu2K86qxRVCYK0rUWUSZeho"
          />
          <CategoryCard 
            tag="Acessórios" 
            titleLine1="Linha"
            titleLine2="VW Jetta"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuCDrdcynIuxd8_Hc50WyupzScpP4saS1Yq5VmJkwu28DeEN6By67esx3he-qM2U6bV_JtGijipqx3CN5DUWJjQ19bzj3NLONSs0bCJk5BA7Fsr--cL9tEoQb9ZHLMwd-5gN9RKkTeuFt2kxdp6Zplj-M2nAEl8hajkYe1MDLvnEueiiIJx1YzndOqu1hMJwD7S7Y-R-DOUfvSprShjP2Rz0WGD5thG8A0PtWfZALexy5h7IzVChprO1JCCfmWRpyiBJgp_fuHFn7GlQ"
          />
          <CategoryCard 
            tag="Performance" 
            titleLine1="Linha"
            titleLine2="Honda Civic"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuAp88kLwnorPtFOZha7Q4gmNT6vkR8VfULBjcVS5o809PBFrKk36BxHQEXdbpU9vkTL5FQ7xKLagypG3D-21f-_xVRT4kkAgU09loXksIm_OyEogmnYBy0IkIQgB0c2qdEgqnKAyI8oijSKzQEfO1I69bhKvoT_8V0ikfrKv_WJsmK-eq2e8SnP86sIr9f3k9EcVBAqp07KcvA5iX3YdBFpkQ6XXlxbToSw2j0vaD3mfZ8LVuedCbwE3Td21nRiB7KruyJ-PTbENseM"
          />
          <CategoryCard 
            tag="Estilo" 
            titleLine1="Linha"
            titleLine2="Mini Cooper"
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuBDIis5o1g5QwIBdCT8hpGPiyQQUu_cTQZ5sw5C-TAKyqP6qM8NAcwZRk5wZg0rXwgi-g8ykX3NiL6ryVv1Qlc-4QREUAVtBVyAuPVU1Nwx2GVn6dNGFRg6Wjk0292FAEIaxv0u4v5ByMnZyTJ3AXs1gZ4g1QwAM51oCQlUw-fqdnf41P0BxR_pvOv3DxEKWKsK-5OuwdUZy3b58U5Of9_74MpvA9EFpXhZGdv-Xd02kuKTwwEyPdW4pX9xcL1r20QV68cVcTMVzdOj"
          />
        </div>

        {/* Flash Offer */}
        <div className="w-full px-6 mb-12">
          <div className="glass-box rounded-xl p-6 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full"></div>
            <div className="flex items-center justify-between mb-4">
              <span className="inline-block px-3 py-1 bg-primary text-white text-[10px] font-black rounded uppercase tracking-wider skew-x-[-10deg]">Oferta Relâmpago</span>
              <Zap className="w-5 h-5 text-yellow-400 animate-pulse" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-white italic">Aerofólio Universal</h3>
            <p className="text-gray-400 text-xs mb-5 font-medium leading-relaxed">Acabamento em fibra de carbono real. Melhore a aerodinâmica e o visual.</p>
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-gray-500 line-through text-xs font-semibold">R$ 1.200</span>
                <span className="text-white font-black text-2xl tracking-tighter">R$ 890<small className="text-sm">,00</small></span>
              </div>
              <button className="px-6 py-3 rounded bg-white text-black hover:bg-primary hover:text-white transition-colors font-bold uppercase text-xs tracking-wider shadow-lg cursor-pointer">
                Comprar
              </button>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="w-full px-6 mb-10">
          <a className="relative w-full flex items-center justify-between px-6 py-4 bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 text-white rounded-xl shadow-lg transition-all hover:scale-[1.02] backdrop-blur-md group" href="#">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-black shadow-[0_0_15px_rgba(37,211,102,0.5)]">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase tracking-widest text-[#25D366] font-bold">Contato Rápido</span>
                <span className="font-bold text-lg leading-none italic">Whatsapp</span>
              </div>
            </div>
            <MessageCircle className="w-5 h-5 text-[#25D366] opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>

        {/* Social Links */}
        <div className="w-full px-6 mb-10">
          <h3 className="text-center text-xs uppercase font-extrabold text-gray-500 mb-5 tracking-[0.2em]">Redes Sociais</h3>
          <div className="flex justify-center gap-5">
            <a className="glass-btn w-12 h-12 rounded-lg flex items-center justify-center text-gray-300 hover:text-primary transition-colors" href="#">
              <Instagram className="w-5 h-5" />
            </a>
            <a className="glass-btn w-12 h-12 rounded-lg flex items-center justify-center text-gray-300 hover:text-blue-500 transition-colors" href="#">
              <Facebook className="w-5 h-5" />
            </a>
            <a className="glass-btn w-12 h-12 rounded-lg flex items-center justify-center text-gray-300 hover:text-red-500 transition-colors" href="#">
              <Youtube className="w-5 h-5" />
            </a>
            <a className="glass-btn w-12 h-12 rounded-lg flex items-center justify-center text-gray-300 hover:text-yellow-500 transition-colors" href="#">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full text-center px-8 pb-8">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-6"></div>
          <p className="text-[10px] text-gray-500 mb-2 font-medium tracking-wide">© 2023 DESTAQUE CARROS. TODOS OS DIREITOS RESERVADOS.</p>
          <p className="text-[9px] text-gray-600 font-mono">CNPJ: 00.000.000/0001-00</p>
        </footer>

      </div>
    </div>
  );
}

function CategoryCard({ tag, titleLine1, titleLine2, image }: { tag: string, titleLine1: string, titleLine2: string, image: string }) {
  return (
    <a className="glass-box relative w-full h-44 rounded-xl overflow-hidden group" href="#">
      <div className="absolute inset-0 w-full h-full bg-black/60 z-10"></div>
      <img alt={`${titleLine1} ${titleLine2}`} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 grayscale group-hover:grayscale-0" src={image} />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent opacity-90 z-10"></div>
      <div className="absolute inset-0 p-6 z-20 flex flex-col justify-center items-start">
        <span className="text-primary text-[10px] font-extrabold uppercase tracking-[0.2em] mb-1 pl-1 border-l-2 border-primary">{tag}</span>
        <h2 className="text-white text-3xl font-black italic uppercase leading-none drop-shadow-lg transform skew-x-[-5deg]">
          {titleLine1} <br/>{titleLine2}
        </h2>
        <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
          <span className="text-xs font-bold text-white border-b border-primary pb-0.5">Ver Produtos</span>
        </div>
      </div>
      <div className="absolute right-4 bottom-4 z-20 opacity-50 group-hover:opacity-100 transition-opacity">
        <div className="border border-white/30 p-2 rounded-full">
          <ArrowRight className="w-4 h-4 text-white/80" />
        </div>
      </div>
    </a>
  );
}
