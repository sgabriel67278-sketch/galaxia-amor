const canvas = document.getElementById("canvas");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;

canvas.height = window.innerHeight;

/* MOUSE */

let mouse = {

    x: canvas.width/2,
    y: canvas.height/2
};

window.addEventListener("mousemove",(e)=>{

    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

/* TOUCH CELULAR */

window.addEventListener("touchmove",(e)=>{

    mouse.x = e.touches[0].clientX;

    mouse.y = e.touches[0].clientY;
});

window.addEventListener("resize",()=>{

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;
});

/* ESTRELLAS */

const stars = [];

for(let i=0;i<1200;i++){

    stars.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        radius:Math.random()*1.8,

        speed:Math.random()*0.4,

        opacity:Math.random()
    });
}

/* PARTICULAS */

const particles = [];

for(let i=0;i<2200;i++){

    const angle = Math.random()*Math.PI*2;

    const radius = Math.random()*420;

    particles.push({

        angle:angle,

        radius:radius,

        size:Math.random()*3,

        speed:0.0005 + Math.random()*0.003,

        color:`hsl(${200 + Math.random()*80},100%,75%)`
    });
}

let galaxyRotation = 0;

/* ANIMACION */

function animate(){

    requestAnimationFrame(animate);

    const bgGradient = ctx.createRadialGradient(

        canvas.width/2,
        canvas.height/2,
        0,

        canvas.width/2,
        canvas.height/2,
        canvas.width
    );

    bgGradient.addColorStop(0,"rgba(8,8,8,0.12)");
    bgGradient.addColorStop(0.4,"rgba(3,3,3,0.22)");
    bgGradient.addColorStop(0.7,"rgba(0,0,0,0.45)");
    bgGradient.addColorStop(1,"rgba(0,0,0,0.92)");

    ctx.fillStyle = bgGradient;

    ctx.fillRect(0,0,canvas.width,canvas.height);

    /* ESTRELLAS */

    for(let star of stars){

        ctx.beginPath();

        ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI*2
        );

        ctx.fill();

        star.y += star.speed;

        if(star.y > canvas.height){

            star.y = 0;

            star.x = Math.random()*canvas.width;
        }
    }

    galaxyRotation += 0.002;

    const centerX =
    canvas.width/2 +
    (mouse.x - canvas.width/2)*0.08;

    const centerY =
    canvas.height/2 +
    (mouse.y - canvas.height/2)*0.08;

    /* GALAXIA */

    for(let p of particles){

        p.angle += p.speed;

        const spiral = p.radius * 0.25;

        const x =
        centerX +
        Math.cos(p.angle + galaxyRotation)
        * (p.radius + spiral);

        const y =
        centerY +
        Math.sin(p.angle + galaxyRotation)
        * (p.radius * 0.35);

        ctx.beginPath();

        ctx.fillStyle = p.color;

        ctx.shadowColor = p.color;

        ctx.shadowBlur = 15;

        ctx.arc(
            x,
            y,
            p.size,
            0,
            Math.PI*2
        );

        ctx.fill();
    }

    /* CENTRO */

    const gradient = ctx.createRadialGradient(

        centerX,
        centerY,
        0,

        centerX,
        centerY,
        150
    );

    gradient.addColorStop(0,"white");
    gradient.addColorStop(0.2,"#ffffff");
    gradient.addColorStop(0.5,"rgba(180,180,255,0.4)");
    gradient.addColorStop(1,"transparent");

    ctx.beginPath();

    ctx.fillStyle = gradient;

    ctx.arc(
        centerX,
        centerY,
        150,
        0,
        Math.PI*2
    );

    ctx.fill();

    /* NEBULOSAS */

    for(let i=0;i<7;i++){

        const nebulaX =
        centerX + Math.cos(galaxyRotation + i)*280;

        const nebulaY =
        centerY + Math.sin(galaxyRotation + i)*180;

        const nebula = ctx.createRadialGradient(

            nebulaX,
            nebulaY,
            0,

            nebulaX,
            nebulaY,
            240
        );

        nebula.addColorStop(0,"rgba(120,120,255,0.05)");
        nebula.addColorStop(0.5,"rgba(255,255,255,0.02)");
        nebula.addColorStop(1,"transparent");

        ctx.beginPath();

        ctx.fillStyle = nebula;

        ctx.arc(
            nebulaX,
            nebulaY,
            240,
            0,
            Math.PI*2
        );

        ctx.fill();
    }
}

animate();

/* TEXTO */

const message = `
Paso tiempo desde el ultimo detatalle que te di, no creas me olvido 
o simplemente ya no me nace 

Tu eres actualemnte la perosona que realmente amo con todo mi corazon y
me doy el tiempo necesario para poder hacerte sentir especial, hacerte sentir que 
sos mi todo, que eres mi universo y galaxia entera, la chica por la cual ahora
me derrito de amor cada vez mas cerca de cumplir nuestro primer mes juntos, nuestra
nueva historia que esamos escribiendo juntosuna historia que tuvo de todo y tiene de todo
ambos podiamos habernos hecho a un lado por los problemas que estabamos pasando o ambos podiamos
tomar el camino mas facil, pero sabiamos que no ibamos a ser para nada felices y decidimos
intentarlo nuevamente por mas discusion que habia llegabamos a solucionarlo por el amor que 
nos va uniendo ya hace meses atras, por esa conexion que tuvimos 
Si un dia quieres que me aleje dimelo y no lo hare porque yo ya decidi que tu seras mi mujer, mi novia,
mi compañera de vida, la mujer que quiero verla al despertar y que me un gran abrazo y un beso

Por mas discusion que tengamos al final del dia se que eres tu y seras tu de ahora en adelante que
nada ni nadie hara que me aleje de ti porque realmente puedo decir que estoy enamorado y que 
TE AMO CON TODO MI CORAZON HASTA QUE DEJE DE LATIR, CON MI TODA MI ALMA POR QUE EL ALMA ES ESTERNA
COMO EL AMOR QUE TE TENGO A TI MI AMORCITOOOOOOOOOOOOOOOOOOOOOOO
`;

const typingText = document.getElementById("typingText");

let index = 0;

function writeText(){

    if(index < message.length){

        typingText.innerHTML += message.charAt(index);

        index++;

        setTimeout(writeText,45);
    }
}

writeText();

/* MUSICA */

const music = document.getElementById("music");

function toggleMusic(){

    if(music.paused){

        music.play();

    }else{

        music.pause();
    }
}