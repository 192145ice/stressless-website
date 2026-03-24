window.onload = function () {
    let box = document.querySelector('.item-8');
    let canvas = document.getElementById('slime');
    let ctx = canvas.getContext('2d');
    let width = box.clientWidth; 
    let height = box.clientHeight; 
    canvas.width = width;
    canvas.height = height;

    //init
    let verly = new Verly(50, canvas, ctx);
    let fluid = new Fluid(50, verly, {
        PARTICLES_COUNT: 100,
        JOIN_DIST: 50,
        STIFFNESS: 0.02,
        GRAVITY: 1,
        POINT_COLOR: '#f9703a',
        LINE_COLOR: '#ffa84afd'
    });
    verly.addEntity(fluid);

    function animate() {
        ctx.fillStyle = '#1d1d1d';
        ctx.fillRect(0, 0, width, height);

        verly.update();
        verly.render();

        fluid.setGravity(new Vector(0, 1)); 
        fluid.makeSurfaceTension();

        for (let i = 0; i < fluid.points.length; i++) {
            if (isNaN(fluid.points[i].pos.x) || isNaN(fluid.points[i].pos.y)) {
                fluid.points = [];
                fluid.init();
                break;
            }
            fluid.points[i].resolveBehaviors({ pos: verly.mouse.coord }, 200, 15);
            for (let j = 0; j < fluid.points.length; j++) {
                fluid.points[j].resolveBehaviors(fluid.points[i], fluid.config.JOIN_DIST - 10, 10);
                fluid.points[i].resolveBehaviors(fluid.points[j], fluid.config.JOIN_DIST - 10, 10);
            }
        }

        requestAnimationFrame(animate);
    }
    animate();
};



// class Fluid
class Fluid extends Entity {
    constructor(itteration, verly, config) {
      super(itteration, verly)
      this.config = config;
  
      this.init();
    }
  
    init() {
      for (let i = 0; i < this.config.PARTICLES_COUNT; i++) {
        this.addFluid();
      }
    }
  
    addFluid() {
      let p = new Point(random(this.verlyInstance.WIDTH), random(this.verlyInstance.HEIGHT)).setRadius(5);
      this.addPoint(p).setColor(this.config.POINT_COLOR)
    }
  
    // fancy named function
    makeSurfaceTension() {
      this.sticks = [];
      for (let i = 0; i < this.points.length; i++) {
        for (let j = 0; j < this.points.length; j++) {
          let dist = this.points[i].pos.dist(this.points[j].pos);
  
          if (dist > 0 && dist < this.config.JOIN_DIST) {
            let s = this.addStick(i, j)
              .setStiffness(this.config.STIFFNESS)
              .setColor(this.config.LINE_COLOR);
          }
        }
      }
    }
  }