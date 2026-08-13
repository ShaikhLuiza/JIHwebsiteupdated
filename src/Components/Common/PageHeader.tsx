import { Link } from "react-router-dom";

interface PageHeaderProps {
  title: string;
  breadcrumb?: string;
}

const PageHeader = ({
  title,
  breadcrumb = "",
}: PageHeaderProps) => {
  return (
    <section className="page-header">
      <div className="page-header-content">
        <div className="page-breadcrumb">
          <Link to="/">Home</Link>

          <span>/</span>

          <span>{breadcrumb}</span>
        </div>

        <h1 className="page-title">
          {title}
        </h1>

        <div className="page-header-line" />
      </div>
    </section>
  );
};

export default PageHeader;