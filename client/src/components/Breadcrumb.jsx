import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Breadcrumb = ({ items }) => {
  return (
    <div className="bg-secondary-light py-4">
      <div className="container-custom">
        <div className="flex items-center gap-2 text-sm">
          {items.map((item, index) => (
            <span key={index} className="flex items-center gap-2">
              {index > 0 && <ChevronRight size={16} className="text-gray" />}
              {item.path ? (
                <Link to={item.path} className="text-gray hover:text-primary">
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium">{item.label}</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Breadcrumb;