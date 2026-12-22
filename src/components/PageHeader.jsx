import { motion } from 'framer-motion';
import './PageHeader.css';

export default function PageHeader({ eyebrow, title, description, image, alt }) {
  return (
    <section className={`page-header ${image ? 'page-header--has-media' : ''}`}>
      {image && (
        <div className="page-header__media" aria-hidden="true">
          <img src={image} alt={alt || ''} />
          <div className="page-header__scrim" />
        </div>
      )}
      <div className="container page-header__inner">
        <motion.span
          className="page-header__eyebrow"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow}
        </motion.span>
        <motion.h1
          className="display-serif page-header__title"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            className="page-header__desc"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
