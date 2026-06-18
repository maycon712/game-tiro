const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Sin,
		C3.Behaviors.Platform,
		C3.Behaviors.solid,
		C3.Behaviors.Anchor,
		C3.Plugins.Text,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Cnds.CompareVar,
		C3.Plugins.Sprite.Acts.SetVisible
	];
};
self.C3_JsPropNameTable = [
	{Senóide: 0},
	{Senóide2: 0},
	{Senóide3: 0},
	{Senóide4: 0},
	{Senóide5: 0},
	{Senóide6: 0},
	{Senóide7: 0},
	{joguinho: 0},
	{Plataforma: 0},
	{Sprite: 0},
	{Sólido: 0},
	{Sprite2: 0},
	{fundo: 0},
	{limbo: 0},
	{porta: 0},
	{Âncora: 0},
	{coletavel: 0},
	{pontos: 0},
	{Vitoria: 0},
	{perdeu: 0},
	{Sprite3: 0},
	{porta2: 0},
	{contagemdepontos: 0}
];

self.InstanceType = {
	joguinho: class extends self.ISpriteInstance {},
	Sprite: class extends self.ISpriteInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	fundo: class extends self.ISpriteInstance {},
	limbo: class extends self.ISpriteInstance {},
	porta: class extends self.ISpriteInstance {},
	coletavel: class extends self.ISpriteInstance {},
	pontos: class extends self.ITextInstance {},
	Vitoria: class extends self.ITextInstance {},
	perdeu: class extends self.ITextInstance {},
	Sprite3: class extends self.ISpriteInstance {},
	porta2: class extends self.ISpriteInstance {}
}