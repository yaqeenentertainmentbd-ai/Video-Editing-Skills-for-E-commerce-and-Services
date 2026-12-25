// build_genius_reel.jsx — Halal-safe 9:16 Genius-Code style template builder
(function buildReel() {
    app.beginUndoGroup("Build Genius Style 9x16 Reel");
    var comp = app.project.items.addComp("Genius_Reel_9x16_Template", 1080, 1920, 1, 15, 30);

    // L01: Deep Purple Studio Background
    var bg = comp.layers.addSolid([0.14, 0.06, 0.28], "L01_Purple_BG", 1080, 1920, 1);
    var ramp = bg.Effects.addProperty("ADBE Ramp");
    ramp.property("Start of Ramp").setValue([540, 760]);
    ramp.property("Start Color").setValue([0.46, 0.09, 0.77, 1]); // #7616C5
    ramp.property("End of Ramp").setValue([540, 1920]);
    ramp.property("End Color").setValue([0.07, 0.04, 0.14, 1]);   // #130A24

    // L07: Rounded Frosted Glass Card
    var card = comp.layers.addShape();
    card.name = "L07_Glass_Card";
    var grp = card.property("Contents").addProperty("ADBE Vector Group");
    var rect = grp.property("Contents").addProperty("ADBE Vector Shape - Rect");
    rect.property("Size").setValue([860, 260]);
    rect.property("Roundness").setValue(42);
    var fill = grp.property("Contents").addProperty("ADBE Vector Graphic - Fill");
    fill.property("Color").setValue([0.45, 0.16, 0.75, 1]);
    var stroke = grp.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
    stroke.property("Color").setValue([1, 1, 1, 1]);
    stroke.property("Stroke Width").setValue(3);
    stroke.property("Opacity").setValue(55);
    card.property("Opacity").setValue(82);
    card.property("Position").setValue([540, 1280]);

    // L08: Hero Text Layer (Bangla-ready — select Hind Siliguri Bold in Character panel)
    var txt = comp.layers.addText("99% HARD WORK");
    txt.name = "L08_Hero_Stat";
    var td = txt.property("Source Text").value;
    td.fontSize = 86;
    td.fillColor = [1, 0.9, 0.25];
    td.justification = ParagraphJustification.CENTER_JUSTIFY;
    txt.property("Source Text").setValue(td);
    txt.property("Position").setValue([540, 1310]);
    var glow = txt.Effects.addProperty("ADBE Glo2");
    glow.property("Glow Radius").setValue(36);
    glow.property("Glow Intensity").setValue(0.9);

    // Pop-in Scale Keyframes (0% -> 100% + bounce expression)
    var sc = txt.property("Transform").property("Scale");
    sc.setValueAtTime(0.0, [0, 0]);
    sc.setValueAtTime(0.32, [100, 100]);
    sc.expression = "amp=0.06;freq=2.6;decay=5.5;n=0;if(numKeys>0){n=nearestKey(time).index;if(key(n).time>time)n--;}t=(n==0)?0:time-key(n).time;if(n>0&&t<1.2){v=velocityAtTime(key(n).time-thisComp.frameDuration/10);value+v*amp*Math.sin(freq*t*2*Math.PI)/Math.exp(decay*t);}else{value;}";

    // L09: Safe-Zone Reminder Guide Layer (Guide Layer won't render in export!)
    var guide = comp.layers.addShape();
    guide.name = "GUIDE_9x16_SafeZone";
    guide.guideLayer = true;
    var gg = guide.property("Contents").addProperty("ADBE Vector Group");
    var gr = gg.property("Contents").addProperty("ADBE Vector Shape - Rect");
    gr.property("Size").setValue([920, 1220]);
    var gs = gg.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
    gs.property("Color").setValue([0, 0.9, 1, 1]);
    gs.property("Stroke Width").setValue(2);
    guide.property("Position").setValue([540, 870]);
    guide.property("Opacity").setValue(35);

    comp.openInViewer();
    app.endUndoGroup();
})();