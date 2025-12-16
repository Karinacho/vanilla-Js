export class HomePage extends HTMLElement {
    constructor() {
        super();
        this.root = this.attachShadow({ mode: 'open' });
        const styles = document.createElement('style');
        this.root.appendChild(styles);

        async function loadCSS() {
            const request = await fetch("/pages/HomePage.css");
            styles.textContent = await request.text();
        }
        loadCSS();
    }

    connectedCallback() {
       const template =  document.getElementById('home-page-template');

       const clone = template.content.cloneNode(true);
      
       clone.querySelector('h1').textContent= "I am Vanilla JS Page";
       clone.querySelector('p').textContent = "Vanilla js created using template, custom Web Components, vanilla Js router"
       this.root.appendChild(clone);
       
    }

    render() {

    }
}

customElements.define('home-page', HomePage);