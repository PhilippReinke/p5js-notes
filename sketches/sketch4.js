function sketch4(p) {
    let size = 20;

    p.setup = function setup() {
        p.createCanvas(400, 400).parent('sketch4');
        p.angleMode(p.DEGREES);
        p.noStroke();

        colors = [];
        for (let i = 0; i < p.width / size; i++) {
            colors[i] = [];
            for (let j = 0; j < p.height / size; j++) {
                colors[i][j] = [p.random([0, 255]), p.random([0, 255])];
            }
        }
    };

    p.draw = function draw() {
        for (let i = 0; i < p.width / size; i++) {
            for (let j = 0; j < p.height / size; j++) {
                p.push();
                p.translate(i * size, j * size);
                p.fill(colors[i][j][0]);
                p.triangle(0, 0, 0, size, size, 0);
                p.fill(colors[i][j][1]);
                p.triangle(size, size, 0, size, size, 0);
                p.pop();
            }
        }
    };
}
