import { Link } from 'react-router-dom';
import EmptyState from './EmptyState';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <div className="container page-body">
      <div className="card">
        <EmptyState
          icon="search"
          title="We couldn't find that page"
          message="The link may be out of date, or the page may have moved."
          action={
            <Link to="/" className="button button-primary">
              Back to the awards
            </Link>
          }
        />
      </div>
    </div>
  );
}
