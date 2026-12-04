import { Link } from 'react-router-dom'
import { ArrowRight } from '../components/Icons'
import { useSeo } from '../lib/useSeo'

export default function NotFound() {
  useSeo({ title: 'Page not found', description: 'That page is not part of the Rmr Dyes site.' })

  return (
    <div className="container not-found">
      <p className="eyebrow eyebrow--bare">404</p>
      <h1>
        This one <em>doesn’t exist</em>.
      </h1>
      <p className="lede">
        The page you’re after isn’t here. The four pieces in the current release are.
      </p>
      <div className="not-found__actions">
        <Link className="btn btn--ink" to="/shop">
          Shop the collection <ArrowRight size={14} />
        </Link>
        <Link className="link-arrow" to="/">
          Back to the home page
        </Link>
      </div>
    </div>
  )
}
