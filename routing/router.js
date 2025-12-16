import { routes } from './routes.js';

const router = {
    init () {
        //initial state so popstate has data
        history.replaceState(
            { route: location.pathname}, "", location.pathname
        )
        //render initial route
        this.render(location.pathname);

        //handle back/forward
        window.addEventListener('popstate', (event) => {
            const route = event.state?.route || '/';
            this.render(route);
        });
    },
    navigate (path) {
        history.pushState({ route: path }, '', path);
        this.render(path);
    },

    render (path)  {
        const main = document.getElementById('main');
        main.innerHTML = '';

        const createPage = routes[path] || routes['/'];
        const pageElement = createPage();
        main.appendChild(pageElement);
    }
}

export default router;