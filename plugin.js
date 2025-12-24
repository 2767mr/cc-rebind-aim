export default class Rebind {
    prestart() {
        sc.OPTIONS_DEFINITION['keys-aim'] = {
            type: 'CONTROLS',
            init: { key1: ig.KEY.MOUSE1, key2: undefined },
            cat: sc.OPTION_CATEGORY.CONTROLS,
        };
        sc.OPTIONS_DEFINITION['keys-dash'] = {
            type: 'CONTROLS',
            init: { key1: ig.KEY.MOUSE2, key2: undefined },
            cat: sc.OPTION_CATEGORY.CONTROLS,
        };
    }
    poststart() {
        ig.lang.labels.sc.gui.options.controls.keys.aim = 'Aim';
        ig.lang.labels.sc.gui.options.controls.keys.dash = 'Dash';
    }
}