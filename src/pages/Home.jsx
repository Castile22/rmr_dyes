import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight } from '../components/Icons'
import Marquee from '../components/Marquee'
import Newsletter from '../components/Newsletter'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { brand, imageSet, priceFrom, priceTo, products } from '../data/products'
import { useSeo } from '../lib/useSeo'

const steps = [
  {
    n: '01',
    title: 'Bind',
    copy: 'The garment is folded and bound by hand. The bind decides where dye can and cannot reach — the pattern is set before any colour goes on.',
  },
  {
    n: '02',
    title: 'Dye',
    copy: 'Colour is worked into the bind in layers: magenta, acid yellow, emerald, orange. How far each one spreads is judged by eye, not by formula.',
  },
  {
    n: '03',
    title: 'Release',
    copy: 'The bind comes away and the spiral, dots or runs are revealed once. Nothing is corrected afterwards — the piece is what the dye made.',
  },
]

export default function Home() {
  useSeo({
    description:
      'Rmr Dyes — hand-dyed, one-of-one garments by Romar Caasi. Four pieces in the current release, each dyed once and sold once.',
  })

  const hero = products[0]
  const heroImg = imageSet(hero.slug, 1400)
  const heroSmall = imageSet(hero.slug, 800)
  const feature = products[1]
  const featureImg = imageSet(feature.slug, 1400)
  const featureSmall = imageSet(feature.slug, 800)
  const story = products[2]
  const storyImg = imageSet(story.slug, 1400)
  const storySmall = imageSet(story.slug, 800)

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow">Hand-dyed · One of one</p>
          <h1 className="hero__title" id="hero-title">
            One of one,
            <br />
            <em>dyed by hand.</em>
          </h1>
          <p className="hero__lede">
            Rmr Dyes is the small-batch label of {brand.owner}. Each garment is tied, dyed and
            released on its own — a single piece, a single size, no repeat.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--ink" to="/shop">
              Shop the drop <ArrowRight size={14} />
            </Link>
            <Link className="link-arrow" to="/about">
              The story
            </Link>
          </div>
          <dl className="hero__meta">
            <div>
              <dt>Pieces</dt>
              <dd>{String(products.length).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Sizes</dt>
              <dd>L – 2XL</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>
                ${priceFrom} – ${priceTo}
              </dd>
            </div>
          </dl>
        </div>

        <figure className="hero__media">
          <picture>
            <source
              type="image/webp"
              srcSet={`${heroSmall.webp} 800w, ${heroImg.webp} 1400w`}
              sizes="(max-width: 900px) 100vw, 52vw"
            />
            <img
              src={heroImg.jpg}
              srcSet={`${heroSmall.jpg} 800w, ${heroImg.jpg} 1400w`}
              sizes="(max-width: 900px) 100vw, 52vw"
              alt={hero.imageAlt}
              width="1400"
              height="1400"
              fetchpriority="high"
              decoding="async"
            />
          </picture>
          <figcaption className="hero__fig">
            <span className="hero__fig-index">01</span>
            <span className="hero__fig-name">{hero.name}</span>
            <span className="hero__fig-price">${hero.price}</span>
          </figcaption>
          <Link
            className="hero__media-link"
            to={`/product/${hero.slug}`}
            aria-label={`View ${hero.name}`}
          >
            <span>View piece</span>
            <ArrowRight size={13} />
          </Link>
        </figure>
      </section>

      <Marquee />

      <section className="section collection" id="collection" aria-labelledby="collection-title">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">The collection</p>
              <h2 id="collection-title">
                Four pieces.
                <br />
                <em>No repeats.</em>
              </h2>
            </div>
            <div className="section-head__aside">
              <p className="small muted">
                Three switchbacks and a reverse, each dyed once and sold once. When a piece is gone,
                it is gone.
              </p>
              <Link className="link-arrow" to="/shop">
                View all pieces <ArrowRight size={13} />
              </Link>
            </div>
          </Reveal>

          <div className="product-grid">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={index * 70}>
                <ProductCard product={product} eager={index < 2} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="feature" aria-labelledby="feature-title">
        <div className="feature__panel">
          <Reveal>
            <p className="eyebrow">The Switchback series</p>
            <h2 id="feature-title">
              A spiral that
              <br />
              <em>won’t sit still.</em>
            </h2>
            <p className="feature__text">
              The same bind, worked different ways. Pulled tight it holds a cyclone; pulled further
              it breaks into rings of dots; run through the full spectrum it becomes the Rainbow
              Longsleeve.
            </p>
            <Link className="link-arrow" to="/shop?collection=Switchback">
              See the Switchback pieces <ArrowRight size={13} />
            </Link>
          </Reveal>
        </div>
        <figure className="feature__media">
          <picture>
            <source
              type="image/webp"
              srcSet={`${featureSmall.webp} 800w, ${featureImg.webp} 1400w`}
              sizes="(max-width: 900px) 100vw, 58vw"
            />
            <img
              src={featureImg.jpg}
              srcSet={`${featureSmall.jpg} 800w, ${featureImg.jpg} 1400w`}
              sizes="(max-width: 900px) 100vw, 58vw"
              alt={feature.imageAlt}
              width="1400"
              height="1400"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <figcaption className="feature__cap">
            <span>02</span> {feature.name} — ${feature.price}, size {feature.size}
          </figcaption>
        </figure>
      </section>

      <section className="section story" aria-labelledby="story-title">
        <div className="container story__inner">
          <Reveal className="story__media">
            <picture>
              <source
                type="image/webp"
                srcSet={`${storySmall.webp} 800w, ${storyImg.webp} 1400w`}
                sizes="(max-width: 900px) 100vw, 52vw"
              />
              <img
                src={storyImg.jpg}
                srcSet={`${storySmall.jpg} 800w, ${storyImg.jpg} 1400w`}
                sizes="(max-width: 900px) 100vw, 52vw"
                alt={story.imageAlt}
                width="1400"
                height="1400"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <p className="story__caption">
              <span>03</span> {story.name} — ${story.price}, size {story.size}
            </p>
          </Reveal>

          <Reveal className="story__copy" delay={90}>
            <p className="eyebrow">Inside the studio</p>
            <h2 id="story-title">
              Nothing here is <em>printed</em>.
            </h2>
            <div className="story__body">
              <p>
                Every piece starts as a plain black garment. It is folded, bound and dyed by hand,
                then the bind is cut away — and whatever the dye did underneath becomes the pattern.
              </p>
              <p>
                That is why the catalogue is four pieces instead of forty, and why nothing is
                restocked. You are looking at the only version of this garment that exists.
              </p>
            </div>
            <Link className="link-arrow" to="/about">
              Read the brand story <ArrowRight size={13} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--ruled process" aria-labelledby="process-title">
        <div className="container">
          <Reveal className="process__head">
            <p className="eyebrow">How a piece is made</p>
            <h2 id="process-title">
              Bind. Dye. <em>Release.</em>
            </h2>
            <p className="small muted process__aside">
              No two binds release the same way, which is the whole point.
            </p>
          </Reveal>
          <ol className="process__list">
            {steps.map((step, index) => (
              <Reveal as="li" className="process__item" key={step.n} delay={index * 80}>
                <span className="process__num">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="process__foot">
            <Link className="btn" to="/shop">
              See the four pieces <ArrowDown size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
