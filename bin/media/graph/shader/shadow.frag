// Теневой шейдер: из текстуры берётся только альфа, цвет всегда чёрный.
// Гарантирует чёрный силуэт модели в FBO тени независимо от того,
// подменяет ли модель свою текстуру (Render.shadowtex).
uniform sampler2D colorMap;
varying vec4 texcoord;

void main()
{
    vec4 color = texture2D(colorMap, texcoord.rg);
    float alpha = clamp(color.a, 0.0, 1.0);
    gl_FragColor = vec4(0.0, 0.0, 0.0, alpha);
}
