import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ThemeToggle from './ThemeToggle';

const GROUPS = [
    {
        label: 'Start',
        links: [
            { title: 'Get Started', to: '/start/' },
            { title: 'Layouts', to: '/layouts/' },
        ],
    },
    {
        label: 'Modules',
        links: [
            { title: 'Base', to: '/base/' },
            { title: 'Grids', to: '/grids/' },
            { title: 'Forms', to: '/forms/' },
            { title: 'Buttons', to: '/buttons/' },
            { title: 'Tables', to: '/tables/' },
            { title: 'Menus', to: '/menus/' },
        ],
    },
    {
        label: 'More',
        links: [
            { title: 'Tools', to: '/tools/' },
            { title: 'Customize', to: '/customize/' },
            { title: 'Extend', to: '/extend/' },
            { title: 'Releases', href: 'https://github.com/pure-css/pure/releases/' },
        ],
    },
];

function Menu() {
    return (
        <>
            <a href="#menu" id="menuLink" className="menu-link" aria-label="Menu" aria-controls="menu" aria-expanded="false">
                <span></span>
            </a>

            <div id="menu">
                <Link className="menu-logo" to="/">
                    <img className="logo" src={useBaseUrl('img/logo_pure@2x.png')} alt="Pure" width="139" height="24" />
                </Link>

                {GROUPS.map(({ label, links }) => (
                    <div key={label} className="pure-menu">
                        <span id={`menu-${label.toLowerCase()}`} className="menu-label">{label}</span>

                        <ul className="pure-menu-list" aria-labelledby={`menu-${label.toLowerCase()}`}>
                            {links.map(({ title, to, href }) => (
                                <li key={title} className="pure-menu-item">
                                    {/* isNavLink marks the link to the current page. */}
                                    {to
                                        ? <Link to={to} isNavLink className="pure-menu-link">{title}</Link>
                                        : <a href={href} className="pure-menu-link">{title}</a>}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
                <ThemeToggle />
            </div>
        </>
    );
}

export default Menu;
