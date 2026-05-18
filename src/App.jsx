import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Bath,
  Bed,
  Building,
  Car,
  ChevronRight,
  Home,
  Instagram,
  Landmark,
  Linkedin,
  Mail,
  MapPin,
  Maximize,
  Menu,
  MessageCircle,
  Phone,
  Star,
  X,
} from 'lucide-react';
import { categories, contactInfo, properties, testimonials } from './data/content.js';
import styles from './App.module.css';
import { cn } from './utils/cn.js';
import logoUrbanPrime from './assets/perfil_imobiliaria.png';
import edificioUrbanPrime from './assets/edificio_urban_prime.png';

function Logo() {
  return (
    <a href="#" className={styles.logo} aria-label="Urban Prime Imobiliaria">
      <img src={logoUrbanPrime} alt="" className={styles.logoImage} />
      <span>
        <span className={styles.logoName}>Urban Prime</span>
        <span className={styles.logoSuffix}>Imobiliaria</span>
      </span>
    </a>
  );
}

function Eyebrow({ children, centered = false }) {
  return (
    <div className={cn(styles.eyebrow, centered && styles.eyebrowCentered)}>
      <span />
      <p>{children}</p>
      <span />
    </div>
  );
}

function SectionTitle({ eyebrow, children }) {
  return (
    <motion.div
      className={styles.sectionHeader}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <Eyebrow centered>{eyebrow}</Eyebrow>
      <h2>{children}</h2>
    </motion.div>
  );
}

function PropertySpecs({ property }) {
  return (
    <div className={styles.propertySpecs}>
      {property.bedrooms ? (
        <span>
          <Bed size={16} />
          {property.bedrooms}
        </span>
      ) : null}
      {property.bathrooms ? (
        <span>
          <Bath size={16} />
          {property.bathrooms}
        </span>
      ) : null}
      <span>
        <Maximize size={16} />
        {property.area}
      </span>
    </div>
  );
}

function PropertyModal({ property, imageIndex, setImageIndex, onClose }) {
  if (!property) return null;

  return (
    <motion.div
      className={styles.modalOverlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      onClick={onClose}
    >
      <motion.div
        className={styles.modal}
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.modalHeader}>
          <h2>{property.title}</h2>
          <button type="button" onClick={onClose} aria-label="Fechar detalhes">
            <X size={20} />
          </button>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.gallery}>
            <div className={styles.galleryMain}>
              <img src={property.images[imageIndex]} alt={property.title} />
            </div>
            <div className={styles.thumbnails}>
              {property.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  className={cn(index === imageIndex && styles.thumbnailActive)}
                  onClick={() => setImageIndex(index)}
                  aria-label={`Imagem ${index + 1} de ${property.title}`}
                >
                  <img src={image} alt="" />
                </button>
              ))}
            </div>
          </div>

          <div className={styles.modalGrid}>
            <div>
              <p className={styles.modalPrice}>{property.price}</p>
              <p className={styles.modalLocation}>
                <MapPin size={16} />
                {property.location}
              </p>
              <p className={styles.modalDescription}>{property.description}</p>

              <div className={styles.modalFeatures}>
                {property.bedrooms ? (
                  <div>
                    <span>
                      <Bed size={16} />
                      Quartos
                    </span>
                    <strong>{property.bedrooms}</strong>
                  </div>
                ) : null}
                {property.bathrooms ? (
                  <div>
                    <span>
                      <Bath size={16} />
                      Banheiros
                    </span>
                    <strong>{property.bathrooms}</strong>
                  </div>
                ) : null}
                <div>
                  <span>
                    <Maximize size={16} />
                    Area
                  </span>
                  <strong>{property.area}</strong>
                </div>
                {property.garages ? (
                  <div>
                    <span>
                      <Car size={16} />
                      Vagas
                    </span>
                    <strong>{property.garages}</strong>
                  </div>
                ) : null}
              </div>
            </div>

            <aside className={styles.interestBox}>
              <h3>Tenho Interesse</h3>
              <div className={styles.interestList}>
                <p>
                  <Phone size={16} />
                  <span>
                    <small>Telefone</small>
                    {contactInfo.mobile}
                  </span>
                </p>
                <p>
                  <Mail size={16} />
                  <span>
                    <small>Email</small>
                    {contactInfo.email}
                  </span>
                </p>
              </div>
              <a
                href={`https://wa.me/5561999999999?text=${encodeURIComponent(
                  `Ola! Tenho interesse no imovel: ${property.title}`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className={styles.goldButton}
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </aside>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProperties =
    activeCategory === 'all'
      ? properties
      : properties.filter((property) => property.category === activeCategory);

  const handleSubmit = (event) => {
    event.preventDefault();
    const whatsappMessage = `Ola! Meu nome e ${formData.name}. ${formData.message}`;
    window.open(
      `https://wa.me/5561999999999?text=${encodeURIComponent(whatsappMessage)}`,
      '_blank',
    );
  };

  return (
    <div className={styles.page}>
      <header className={cn(styles.header, scrolled && styles.headerScrolled)}>
        <div className={styles.navShell}>
          <Logo />
          <nav className={styles.desktopNav}>
            <a href="#imoveis">Imoveis</a>
            <a href="#sobre">Sobre</a>
            <a href="#depoimentos">Depoimentos</a>
            <a href="#contato" className={styles.navCta}>
              Contato
            </a>
          </nav>
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen ? (
          <motion.nav
            className={styles.mobileNav}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {['imoveis', 'sobre', 'depoimentos', 'contato'].map((item) => (
              <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)}>
                {item}
              </a>
            ))}
          </motion.nav>
        ) : null}
      </header>

      <section className={styles.hero}>
        <motion.div className={styles.heroMedia} style={{ opacity: heroOpacity, scale: heroScale }}>
          <div className={styles.heroOverlayTop} />
          <div className={styles.heroOverlayRadial} />
          <img
            src="https://images.unsplash.com/photo-1777400547618-2fb8571fb11c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Residencia premium Urban Prime"
          />
        </motion.div>

        <div className={styles.heroContent}>
          <motion.div
            className={styles.heroCopy}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Eyebrow centered>Brasilia</Eyebrow>
            <h1>
              Imoveis que Representam
              <br />
              <span>Seu Estilo de Vida</span>
            </h1>
            <p>
              Residencias premium cuidadosamente selecionadas
              <br />
              nas areas mais desejadas de Brasilia
            </p>
            <div className={styles.heroActions}>
              <motion.a href="#imoveis" className={styles.goldButton} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                Ver Imoveis Disponiveis
                <ChevronRight size={16} />
              </motion.a>
              <motion.a href="#contato" className={styles.outlineButton} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                Falar com Consultor
                <MessageCircle size={16} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className={styles.scrollCue}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <motion.span animate={{ y: [0, 16, 0] }} transition={{ duration: 3, repeat: Infinity }} />
        </motion.div>
      </section>

      <section id="sobre" className={styles.about}>
        <div className={styles.aboutGlow} />
        <div className={styles.wideShell}>
          <div className={styles.aboutGrid}>
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Eyebrow>Excelencia</Eyebrow>
              <h2 className={styles.editorialTitle}>
                15 Anos Conectando Pessoas
                <br />
                <span>aos Melhores Enderecos</span>
              </h2>
              <p className={styles.aboutText}>
                A Urban Prime e referencia no mercado imobiliario de ultra luxo em Brasilia.
                Oferecemos um portfolio exclusivo de residencias premium em Lago Sul, Lago Norte e
                Park Way, com atendimento personalizado e absoluta discricao para clientes que
                buscam o extraordinario.
              </p>
              <div className={styles.metrics}>
                <div>
                  <strong>
                    850<span>+</span>
                  </strong>
                  <p>Transacoes</p>
                </div>
                <div>
                  <strong>
                    98<span>%</span>
                  </strong>
                  <p>Satisfacao</p>
                </div>
                <div>
                  <strong>
                    15<span>+</span>
                  </strong>
                  <p>Anos</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className={styles.aboutImage}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={edificioUrbanPrime}
                alt="Edificio moderno noturno"
              />
              <div className={styles.certification}>
                <span>Certificacao</span>
                <strong>CRECI DF 8745-F</strong>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="imoveis" className={styles.properties}>
        <div className={styles.wideShell}>
          <SectionTitle eyebrow="Imoveis">
            Residencias <span>Premium</span>
          </SectionTitle>

          <div className={styles.filters}>
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <motion.button
                  key={category.key}
                  type="button"
                  className={cn(activeCategory === category.key && styles.filterActive)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveCategory(category.key)}
                >
                  <Icon size={15} />
                  {category.label}
                </motion.button>
              );
            })}
          </div>

          <div className={styles.propertyGrid}>
            {filteredProperties.map((property, index) => (
              <motion.article
                key={property.id}
                className={styles.propertyCard}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => {
                  setSelectedProperty(property);
                  setSelectedImageIndex(0);
                }}
              >
                <div className={styles.propertyImage}>
                  <motion.img
                    src={property.image}
                    alt={property.title}
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className={styles.propertyOverlay} />
                  <p>{property.price}</p>
                </div>
                <div className={styles.propertyInfo}>
                  <h3>{property.title}</h3>
                  <p className={styles.propertyLocation}>
                    <MapPin size={14} />
                    {property.location}
                  </p>
                  <PropertySpecs property={property} />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="depoimentos" className={styles.testimonials}>
        <div className={styles.testimonialGlow} />
        <div className={styles.mediumShell}>
          <SectionTitle eyebrow="Clientes">
            Historias de <span>Sucesso</span>
          </SectionTitle>
          <div className={styles.testimonialGrid}>
            {testimonials.map((testimonial, index) => (
              <motion.article
                key={testimonial.name}
                className={styles.testimonialCard}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.18, duration: 0.8 }}
              >
                <div className={styles.stars}>
                  {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                    <Star key={starIndex} size={15} />
                  ))}
                </div>
                <p>"{testimonial.text}"</p>
                <div className={styles.testimonialAuthor}>
                  <img src={testimonial.image} alt={testimonial.name} />
                  <span>
                    <strong>{testimonial.name}</strong>
                    <small>{testimonial.role}</small>
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className={styles.contact}>
        <div className={styles.contactShell}>
          <SectionTitle eyebrow="Contato">
            Encontre Seu <span>Proximo Endereco</span>
          </SectionTitle>
          <div className={styles.contactGrid}>
            <motion.form
              className={styles.form}
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              {[
                ['name', 'Nome Completo', 'text'],
                ['email', 'Email', 'email'],
                ['phone', 'Telefone', 'tel'],
              ].map(([field, placeholder, type]) => (
                <input
                  key={field}
                  type={type}
                  required
                  value={formData[field]}
                  onChange={(event) => setFormData({ ...formData, [field]: event.target.value })}
                  placeholder={placeholder}
                />
              ))}
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                placeholder="Mensagem"
              />
              <motion.button type="submit" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                Enviar Mensagem
              </motion.button>
            </motion.form>

            <motion.div
              className={styles.contactDetails}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              {[
                [Phone, 'Telefone', `${contactInfo.phone}|${contactInfo.mobile}`],
                [Mail, 'Email', contactInfo.email],
                [MapPin, 'Endereco', `${contactInfo.address}|${contactInfo.city}`],
              ].map(([Icon, label, value]) => (
                <div key={label} className={styles.contactItem}>
                  <span>
                    <Icon size={18} />
                  </span>
                  <p>
                    <small>{label}</small>
                    {String(value)
                      .split('|')
                      .map((line) => (
                        <strong key={line}>{line}</strong>
                      ))}
                  </p>
                </div>
              ))}
              <div className={styles.hours}>
                <small>Horario de Atendimento</small>
                <p>Segunda a Sexta: 9h as 19h</p>
                <p>Sabado: 9h as 14h</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.wideShell}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <Logo />
              <p>
                Transformando sonhos residenciais
                <br />
                em enderecos exclusivos
              </p>
              <div>
                <a href="#" aria-label="Instagram">
                  <Instagram size={16} />
                </a>
                <a href="#" aria-label="LinkedIn">
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
            <div>
              <h4>Navegacao</h4>
              <a href="#imoveis">Imoveis</a>
              <a href="#sobre">Sobre</a>
              <a href="#depoimentos">Depoimentos</a>
              <a href="#contato">Contato</a>
            </div>
            <div>
              <h4>Categorias</h4>
              <a href="#imoveis">Apartamentos</a>
              <a href="#imoveis">Casas</a>
              <a href="#imoveis">Terrenos</a>
              <a href="#imoveis">Coberturas</a>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>© 2026 Urban Prime Imobiliaria</p>
            <p>CRECI DF 8745-F</p>
          </div>
        </div>
      </footer>

      <PropertyModal
        property={selectedProperty}
        imageIndex={selectedImageIndex}
        setImageIndex={setSelectedImageIndex}
        onClose={() => setSelectedProperty(null)}
      />
    </div>
  );
}
