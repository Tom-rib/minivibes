class Input3D {
    constructor() {
        this.keys = {
            'Z': false,
            'Q': false,
            'S': false,
            'D': false,
            'SHIFT': false,
            ' ': false,
            '1': false,
            '2': false,
            '3': false,
            'ENTER': false,
            'R': false,
            'ESCAPE': false
        };
    }

    init(target) {
        console.log('🎹 Input3D.init() called on:', target === window ? 'window' : target.constructor.name);
        
        target.addEventListener('keydown', (e) => {
            // Log every key press for debugging
            if (!['z', 'q', 's', 'd', 'shift', ' ', '1', '2', '3', 'enter', 'escape', 'r'].includes(e.key.toLowerCase())) {
                // Don't spam console for irrelevant keys
            } else {
                console.log(`⌨️ KEY DOWN: "${e.key}"`);
            }
            
            let key = e.key;
            if (key === ' ') key = ' ';
            else if (key === 'Enter') key = 'ENTER';
            else if (key === 'Escape') key = 'ESCAPE';
            else key = key.toUpperCase();

            if (key in this.keys) {
                this.keys[key] = true;
                console.log(`   ✅ Set ${key} = true`);
            }
        });

        target.addEventListener('keyup', (e) => {
            let key = e.key;
            if (key === ' ') key = ' ';
            else if (key === 'Enter') key = 'ENTER';
            else if (key === 'Escape') key = 'ESCAPE';
            else key = key.toUpperCase();

            if (key in this.keys) {
                this.keys[key] = false;
                console.log(`   ✅ Set ${key} = false`);
            }
        });
        
        console.log('✅ Input3D event listeners configured on', target === window ? 'window' : target.constructor.name);
    }

    update() {
        const state = {
            forward: this.keys['Z'],
            back: this.keys['S'],
            left: this.keys['Q'],
            right: this.keys['D'],
            isDrifting: this.keys['SHIFT'],
            isJumping: this.keys[' '],
            select1: this.keys['1'],
            select2: this.keys['2'],
            select3: this.keys['3'],
            start: this.keys['ENTER'],
            restart: this.keys['R'],
            menu: this.keys['ESCAPE']
        };
        
        // Log movement inputs
        if (state.forward || state.back || state.left || state.right) {
            console.log('🎮 Input detected:', {
                Z: state.forward ? '✓' : ' ',
                S: state.back ? '✓' : ' ',
                Q: state.left ? '✓' : ' ',
                D: state.right ? '✓' : ' '
            });
        }
        
        return state;
    }
}

window.Input3D = Input3D;

