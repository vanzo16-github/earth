uniform sampler2D uTextureDay;
uniform sampler2D uTextureNight;
uniform sampler2D uTextureClouds;
uniform vec3 uSunDirection;
uniform vec3 uAtmosphereDay;
uniform vec3 uAtmosphereNight;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

void main() {
    vec3 viewDirection = normalize(vPosition - cameraPosition);
    vec3 normal = normalize(vNormal);
    vec3 color = vec3(1.0);

    float sunOrientation = dot(uSunDirection, normal);
    color = vec3(sunOrientation);
    
    float mixDay = smoothstep(-0.25, 0.5, sunOrientation);
    vec3 dayColor = texture(uTextureDay, vUv).rgb;
    vec3 nightColor = texture(uTextureNight, vUv).rgb;
    color = mix(nightColor, dayColor, mixDay);

    vec2 cloudsColor = texture(uTextureClouds, vUv).rg;
    float mixCloud = smoothstep(0.4, 1.0, cloudsColor.g);
    mixCloud *= mixDay;
    color = mix(color, vec3(1.0), mixCloud);

    float frenel = dot(viewDirection, normal) + 1.0;
    frenel = pow(frenel, 2.0);

    // float mixAtm = smoothstep(0.2, 1.1, sunOrientation);
    // vec3 atmColor = mix(uAtmosphereNight, uAtmosphereDay, mixAtm);
    // color = mix(color, atmColor, frenel*mixAtm);
    
    // Final color
    gl_FragColor = vec4(color, 1.0);

}