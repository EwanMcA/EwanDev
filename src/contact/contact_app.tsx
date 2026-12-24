import TabletApp from '../tablet_app';
import styles from './contact_app.module.scss';
import { CONTACT_LINKS } from './data';

type ContactAppProps = {
  open: boolean;
};

// Ways to get in touch, laid out like the apps on a home screen.
const ContactApp = ({ open }: ContactAppProps) => (
  <TabletApp open={open} label="Contact" name="contact.app">
    <ul className={styles.links}>
      {CONTACT_LINKS.map(({ name, link, color, icon }) => (
        <li key={name}>
          <a href={link}>
            <span className={styles.icon} style={{ backgroundColor: color }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={icon} />
              </svg>
            </span>
            {name}
          </a>
        </li>
      ))}
    </ul>
  </TabletApp>
);

export default ContactApp;
