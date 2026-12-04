import { Link } from 'react-router-dom'
import { ArrowRight } from '../components/Icons'
import Reveal from '../components/Reveal'
import { brand, imageSet, priceFrom, products, sizes } from '../data/products'
import { useSeo } from '../lib/useSeo'

const techniques = [
  {
    n: '01',
    name: 'Switchback',
    copy: 'The spiral bind, worked from the centre of the garment outward. Three of the four pieces in this release begin here.',
  },
  {
    n: '02',
    name: 'Dotted',
    copy: 'The same bind pulled tighter, so dye only reaches the peaks. The spiral opens into rings of hollow dots.',
  },
  {
    n: '03',
    name: 'Reverse',
    copy: 'Dyed from the back of the bind. A black field is left intact and pierced with small, close eyelets.',
  },
]

const principles = [
  {
    title: 'One of one',
    copy: 'Each listing is a single garment in a single size. There is no second run, no re-cut, no re-dye.',
  },
  {
    title: 'Small batch',
    copy: 'Pieces are dyed individually and released together, only when they are finished — not on a seasonal calendar.',
  },
  {
    title: 'Direct',
    copy: 'Orders and questions go straight to the label. Nothing is routed through a reseller or a warehouse.',
  },
]

export default function About() {
  useSeo({
    title: 'The brand',
    description:
      'Rmr Dyes is the hand-dyed label of Romar Caasi: one-of-one garments, bound and dyed individually and released in small batches.',
  })

  const band = imageSet(products[3].slug, 1400)
  const bandSmall = imageSet(products[3].slug, 800)
  const portrait = imageSet(products[1].slug, 1400)
  const portraitSmall = imageSet(products[1].slug, 800)

  return (
    <>
      <div className="about-hero">
        <div className="container">
          <p className="eyebrow">The brand</p>
          <h1 className="about-hero__title">
            Rmr <em>Dyes</em>
          </h1>
          <div className="about-hero__row">
            <p className="about-hero__lede">
              A one-person dye practice making garments one at a time — bound, dyed and released
              without a second version.
            </p>
            <p className="about-hero__owner">
              Owner &amp; dyer
              <br />
              <strong>{brand.owner}</strong>
            </p>
          </div>
        </div>
      </div>

      <figure className="about-band">
        <picture>
          <source
            type="image/webp"
            srcSet={`${bandSmall.webp} 800w, ${band.webp} 1400w`}
            sizes="100vw"
          />
          <img
            src={band.jpg}
            srcSet={`${bandSmall.jpg} 800w, ${band.jpg} 1400w`}
            sizes="100vw"
            alt={products[3].imageAlt}
            width="1400"
            height="1050"
            decoding="async"
          />
        </picture>
        <figcaption>
          {products[3].name} — ${products[3].price}, size {products[3].size}
        </figcaption>
      </figure>

      <section className="section about-practice" aria-labelledby="practice-title">
        <div className="container about-grid">
          <Reveal>
            <p className="eyebrow">The practice</p>
            <h2 id="practice-title">
              Hand-dye, <em>nothing else</em>.
            </h2>
          </Reveal>
          <Reveal className="about-copy" delay={80}>
            <p>
              Rmr Dyes is a small-batch label working in hand-dye. Garments are bound and dyed
              individually, photographed flat on the same black-and-white check you see across this
              site, and listed one piece at a time.
            </p>
            <p>
              The label is owned and run by {brand.owner}. The pieces in this release are his work:
              black garments worked with magenta, acid yellow, emerald, violet, camel and orange
              until the dye resolves into a spiral, a field of dots or a set of runs.
            </p>
            <p>
              Nothing is printed, nothing is repeated, and the four pieces on the shop page are the
              whole release.
            </p>
            <dl className="facts">
              <div>
                <dt>Owner</dt>
                <dd>{brand.owner}</dd>
              </div>
              <div>
                <dt>Practice</dt>
                <dd>Hand-dye, small batch, one of one</dd>
              </div>
              <div>
                <dt>Release</dt>
                <dd>
                  {String(products.length).padStart(2, '0')} pieces, from ${priceFrom}
                </dd>
              </div>
              <div>
                <dt>Sizes</dt>
                <dd>{sizes.join(' and ')} — one garment each</dd>
              </div>
              <div>
                <dt>Enquiries</dt>
                <dd>
                  <a href={`mailto:${brand.email}`}>{brand.email}</a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section section--ruled" aria-labelledby="principles-title">
        <div className="container">
          <Reveal className="section-head section-head--compact">
            <div>
              <p className="eyebrow">What that means</p>
              <h2 id="principles-title">
                Three rules, <em>kept</em>.
              </h2>
            </div>
          </Reveal>
          <div className="principles">
            {principles.map((principle, index) => (
              <Reveal className="principle" key={principle.title} delay={index * 70}>
                <span className="principle__num">{String(index + 1).padStart(2, '0')}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-language" aria-labelledby="language-title">
        <div className="container about-language__inner">
          <Reveal className="about-language__media">
            <picture>
              <source
                type="image/webp"
                srcSet={`${portraitSmall.webp} 800w, ${portrait.webp} 1400w`}
                sizes="(max-width: 900px) 100vw, 46vw"
              />
              <img
                src={portrait.jpg}
                srcSet={`${portraitSmall.jpg} 800w, ${portrait.jpg} 1400w`}
                sizes="(max-width: 900px) 100vw, 46vw"
                alt={products[1].imageAlt}
                width="1400"
                height="1400"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <p className="about-language__caption">
              <span>02</span> The dotted bind, pulled tight
            </p>
          </Reveal>

          <div className="about-language__copy">
            <Reveal>
              <p className="eyebrow">The dye language</p>
              <h2 id="language-title">
                Three binds, <em>one hand</em>.
              </h2>
              <p className="about-copy-single">
                The names on the pieces describe how the garment was bound. They are the closest thing
                the label has to a signature.
              </p>
            </Reveal>
            <div className="techniques">
              {techniques.map((technique, index) => (
                <Reveal className="technique" key={technique.name} delay={index * 60}>
                  <span className="technique__num">{technique.n}</span>
                  <h3>{technique.name}</h3>
                  <p>{technique.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container about-cta__inner">
          <div>
            <p className="eyebrow">The current release</p>
            <h2>
              Four pieces. <em>Four owners.</em>
            </h2>
          </div>
          <div className="about-cta__actions">
            <Link className="btn btn--ink" to="/shop">
              Shop the collection <ArrowRight size={14} />
            </Link>
            <Link className="link-arrow" to="/contact">
              Ask about a piece
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
