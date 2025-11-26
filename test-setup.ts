import { Window } from 'happy-dom';

const window = new Window();
const document = window.document;

global.window = window as any;
global.document = document as any;
global.navigator = window.navigator;
global.HTMLElement = window.HTMLElement;
global.customElements = window.customElements;
