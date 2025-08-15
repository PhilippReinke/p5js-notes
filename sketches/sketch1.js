function sketch1(p) {
    let angle = 0;

    p.setup = function setup() {
        p.createCanvas(400, 400).parent('sketch1');
        p.rectMode(p.CENTER);
        p.angleMode(p.DEGREES);
    };

    p.draw = function draw() {
        p.background(220);
        p.translate(p.width / 2, p.height / 2);
        p.rotate(angle);
        p.rect(0, 0, 100, 50);

        angle++;
    };
}
