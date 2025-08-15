function sketch5(p) {
    p.setup = function setup() {
        p.createCanvas(600, 600, p.WEBGL).parent('sketch5');

        p.angleMode(p.DEGREES);
        p.colorMode(p.HSB, 360, 100, 100);
        p.imageMode(p.CENTER);

        p.stroke(27, 42, 97);
        p.strokeWeight(4);
    };

    p.draw = function draw() {
        p.clear();
        p.orbitControl(4, 4);

        let radius = 200;

        for (let theta = 0; theta < 180; theta += 5) {
            for (let phi = 0; phi < 360; phi += 5) {
                p.beginShape(p.POINTS);
                p.vertex(radius * p.sin(theta) * p.cos(phi), radius * p.cos(theta), radius * p.sin(theta) * p.sin(phi));
                p.endShape();
            }
        }
    };
}
