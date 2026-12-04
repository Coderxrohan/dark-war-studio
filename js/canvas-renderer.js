/**
 * Dark War Studio — Canvas Renderer Engine (Enhanced)
 * Renders 1254 x 1254 HD Infographics directly onto HTML5 Canvas.
 * Adheres strictly to 541 • PRIMΣ visual identity specifications.
 */

class DWCanvasRenderer {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d', { alpha: false });
    this.uploadedImage = null;
    this.imageCache = new Map();
    
    // Enable high DPI rendering
    this.setupHighDPI();
  }

  setupHighDPI() {
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = 1254;
    this.canvas.height = 1254;
    this.canvas.style.width = '1254px';
    this.canvas.style.height = '1254px';
    this.ctx.scale(dpr, dpr);
  }

  setUploadedImage(img) {
    this.uploadedImage = img;
  }

  clearUploadedImage() {
    this.uploadedImage = null;
  }

  render(data) {
    const ctx = this.ctx;
    const width = 1254;
    const height = 1254;
    const dpr = window.devicePixelRatio || 1;

    // Reset transform for clean rendering
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // ========== 1. BACKGROUND ==========
    this.drawBackground(ctx, width, height);
    
    // ========== 2. HEADER SECTION ==========
    this.drawHeader(ctx, width, data);
    
    // ========== 3. CONTENT PANELS ==========
    this.drawContentPanels(ctx, width, height, data);
    
    // ========== 4. WARNING BANNER ==========
    this.drawWarningBanner(ctx, width, data);
    
    // ========== 5. WATERMARK ==========
    this.drawWatermark(ctx, width, data);
  }

  drawBackground(ctx, width, height) {
    // Deep navy radial gradient
    const bgGrad = ctx.createRadialGradient(
      width / 2, height / 2, 50,
      width / 2, height / 2, 900
    );
    bgGrad.addColorStop(0, '#10283D');
    bgGrad.addColorStop(0.5, '#0a1f35');
    bgGrad.addColorStop(1, '#040d16');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle tactical grid pattern
    ctx.strokeStyle = 'rgba(42, 63, 85, 0.15)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Diagonal scanlines for texture
    ctx.strokeStyle = 'rgba(255, 213, 47, 0.02)';
    ctx.lineWidth = 1;
    for (let i = -height; i < width + height; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + height, height);
      ctx.stroke();
    }

    // Outer framing border - gold
    ctx.strokeStyle = 'rgba(255, 213, 47, 0.4)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, width - 4, height - 4);

    // Inner accent border - red
    ctx.strokeStyle = 'rgba(243, 38, 38, 0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, width - 16, height - 16);
  }

  drawHeader(ctx, width, data) {
    // Game Mark Title (DARK WAR / SURVIVAL)
    ctx.font = 'italic 900 38px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    
    const leftMark = data.gameMarkLeft || 'DARK WAR';
    const rightMark = data.gameMarkRight || 'SURVIVAL';
    
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(leftMark, 40, 48);
    
    const leftMarkWidth = ctx.measureText(leftMark).width;
    ctx.fillStyle = '#F32626';
    ctx.fillText(rightMark, 48 + leftMarkWidth, 48);

    // Top Right Brand Badge
    ctx.fillStyle = '#FFD52F';
    ctx.font = 'italic 800 20px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('541 • PRIMΣ OFFICIAL', width - 40, 43);

    // Decorative separator line
    const sepY = 90;
    ctx.strokeStyle = 'rgba(255, 213, 47, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, sepY);
    ctx.lineTo(width - 40, sepY);
    ctx.stroke();

    // Gold accent dots
    ctx.fillStyle = '#FFD52F';
    for (let i = 0; i < 3; i++) {
      const x = width / 2 + (i - 1) * 16;
      ctx.beginPath();
      ctx.arc(x, sepY, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crimson Main Banner (Angular bevels)
    const bannerY = 105;
    const bannerHeight = 95;
    const bannerPadding = 40;
    
    // Banner gradient
    const bannerGrad = ctx.createLinearGradient(bannerPadding, bannerY, width - bannerPadding, bannerY);
    bannerGrad.addColorStop(0, '#650909');
    bannerGrad.addColorStop(0.3, '#8B0D0D');
    bannerGrad.addColorStop(0.5, '#B51212');
    bannerGrad.addColorStop(0.7, '#8B0D0D');
    bannerGrad.addColorStop(1, '#650909');

    // Angular banner shape
    const bevel = 35;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(bannerPadding, bannerY);
    ctx.lineTo(width - bannerPadding, bannerY);
    ctx.lineTo(width - bannerPadding - bevel, bannerY + bannerHeight);
    ctx.lineTo(bannerPadding + bevel, bannerY + bannerHeight);
    ctx.closePath();

    // Banner fill
    ctx.fillStyle = bannerGrad;
    ctx.fill();

    // Gold border
    ctx.strokeStyle = '#FFD52F';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Inner highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bannerPadding + 4, bannerY + 4);
    ctx.lineTo(width - bannerPadding - 4, bannerY + 4);
    ctx.stroke();

    ctx.restore();

    // Main Banner Title Text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'italic 900 48px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 3;
    ctx.fillText((data.mainTitle || 'WHAT IS STAGING?').toUpperCase(), width / 2, bannerY + bannerHeight / 2 + 2);
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Subtitle / Strategy Strip
    const subY = 215;
    const subHeight = 48;
    
    // Dark panel background
    const subGrad = ctx.createLinearGradient(40, subY, 40, subY + subHeight);
    subGrad.addColorStop(0, 'rgba(16, 40, 61, 0.95)');
    subGrad.addColorStop(1, 'rgba(7, 24, 39, 0.95)');
    
    ctx.fillStyle = subGrad;
    ctx.fillRect(40, subY, width - 80, subHeight);
    
    // Gold border
    ctx.strokeStyle = 'rgba(255, 213, 47, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(40, subY, width - 80, subHeight);
    
    // Corner accents
    ctx.strokeStyle = '#FFD52F';
    ctx.lineWidth = 2;
    const cornerSize = 12;
    // Top-left
    ctx.beginPath();
    ctx.moveTo(40, subY + cornerSize);
    ctx.lineTo(40, subY);
    ctx.lineTo(40 + cornerSize, subY);
    ctx.stroke();
    // Top-right
    ctx.beginPath();
    ctx.moveTo(width - 40 - cornerSize, subY);
    ctx.lineTo(width - 40, subY);
    ctx.lineTo(width - 40, subY + cornerSize);
    ctx.stroke();
    // Bottom-left
    ctx.beginPath();
    ctx.moveTo(40, subY + subHeight - cornerSize);
    ctx.lineTo(40, subY + subHeight);
    ctx.lineTo(40 + cornerSize, subY + subHeight);
    ctx.stroke();
    // Bottom-right
    ctx.beginPath();
    ctx.moveTo(width - 40 - cornerSize, subY + subHeight);
    ctx.lineTo(width - 40, subY + subHeight);
    ctx.lineTo(width - 40, subY + subHeight - cornerSize);
    ctx.stroke();

    ctx.fillStyle = '#FFF1DF';
    ctx.font = '600 22px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(data.subtitle || 'Understanding Equipment Tier Upgrades', width / 2, subY + subHeight / 2);
  }

  drawContentPanels(ctx, width, height, data) {
    const contentY = 280;
    const contentHeight = 660;
    const leftWidth = 530;
    const rightX = 590;
    const rightWidth = width - rightX - 40;

    // ========== LEFT PANEL (Screenshot Container) ==========
    // Panel background
    const leftGrad = ctx.createLinearGradient(40, contentY, 40, contentY + contentHeight);
    leftGrad.addColorStop(0, 'rgba(4, 13, 22, 0.95)');
    leftGrad.addColorStop(1, 'rgba(7, 24, 39, 0.95)');
    
    ctx.fillStyle = leftGrad;
    this.roundRect(ctx, 40, contentY, leftWidth, contentHeight, 16);
    ctx.fill();

    // Left panel border
    ctx.strokeStyle = '#2A3F55';
    ctx.lineWidth = 2;
    this.roundRect(ctx, 40, contentY, leftWidth, contentHeight, 16);
    ctx.stroke();

    // Left Panel Label Bar
    const labelHeight = 48;
    ctx.fillStyle = '#650909';
    this.roundRect(ctx, 40, contentY, leftWidth, labelHeight, { tl: 16, tr: 16, bl: 0, br: 0 });
    ctx.fill();

    // Gold accent line under label
    ctx.fillStyle = '#FFD52F';
    ctx.fillRect(40, contentY + labelHeight, leftWidth, 3);

    // Label text
    ctx.fillStyle = '#FFD52F';
    ctx.font = 'italic 800 22px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(data.leftCaption || 'GAMEPLAY VISUAL DEMO', 40 + leftWidth / 2, contentY + labelHeight / 2);

    // Draw Image inside Left Slot
    const imgX = 55;
    const imgY = contentY + labelHeight + 20;
    const imgWidth = leftWidth - 30;
    const imgHeight = contentHeight - labelHeight - 35;

    if (this.uploadedImage) {
      // Clip to rounded rect
      ctx.save();
      this.roundRect(ctx, imgX, imgY, imgWidth, imgHeight, 8);
      ctx.clip();
      ctx.drawImage(this.uploadedImage, imgX, imgY, imgWidth, imgHeight);
      ctx.restore();
      
      // Overlay border
      ctx.strokeStyle = 'rgba(255, 213, 47, 0.3)';
      ctx.lineWidth = 1;
      this.roundRect(ctx, imgX, imgY, imgWidth, imgHeight, 8);
      ctx.stroke();
    } else {
      // Decorative Placeholder
      ctx.fillStyle = '#0a1f35';
      this.roundRect(ctx, imgX, imgY, imgWidth, imgHeight, 8);
      ctx.fill();
      
      ctx.strokeStyle = 'rgba(255, 213, 47, 0.2)';
      ctx.lineWidth = 1;
      this.roundRect(ctx, imgX, imgY, imgWidth, imgHeight, 8);
      ctx.stroke();

      // Placeholder text
      ctx.fillStyle = '#FFD52F';
      ctx.font = 'bold 24px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('⚡ INGAME SCREENSHOT SLOT ⚡', 40 + leftWidth / 2, imgY + imgHeight / 2 - 20);

      ctx.fillStyle = '#64748b';
      ctx.font = '500 16px "Inter", sans-serif';
      ctx.fillText('Upload authentic equipment/hero screenshot', 40 + leftWidth / 2, imgY + imgHeight / 2 + 20);
      ctx.fillText('via studio sidebar control panel.', 40 + leftWidth / 2, imgY + imgHeight / 2 + 45);
    }

    // ========== RIGHT PANEL 1: Cream/Ivory Definition Panel ==========
    const panel1Y = contentY;
    const panel1Height = 220;
    
    // Cream panel with subtle gradient
    const creamGrad = ctx.createLinearGradient(rightX, panel1Y, rightX, panel1Y + panel1Height);
    creamGrad.addColorStop(0, '#FFF1DF');
    creamGrad.addColorStop(1, '#F5E3D0');
    
    ctx.fillStyle = creamGrad;
    this.roundRect(ctx, rightX, panel1Y, rightWidth, panel1Height, 16);
    ctx.fill();
    
    // Gold border
    ctx.strokeStyle = '#F5E3D0';
    ctx.lineWidth = 3;
    this.roundRect(ctx, rightX, panel1Y, rightWidth, panel1Height, 16);
    ctx.stroke();

    // Inner gold accent line
    ctx.strokeStyle = '#FFD52F';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rightX + 16, panel1Y + 56);
    ctx.lineTo(rightX + rightWidth - 16, panel1Y + 56);
    ctx.stroke();

    // Panel 1 Title
    ctx.fillStyle = '#650909';
    ctx.font = 'italic 900 24px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('CORE MECHANIC DEFINITION', rightX + 24, panel1Y + 20);

    // Panel 1 Copy
    ctx.fillStyle = '#0f172a';
    ctx.font = '600 20px "Inter", sans-serif';
    ctx.textAlign = 'left';
    this.wrapText(ctx, data.panel1 || '', rightX + 24, panel1Y + 68, rightWidth - 48, 28);

    // ========== RIGHT PANEL 2: Secondary Strategy Details ==========
    const panel2Y = contentY + 245;
    const panel2Height = 210;
    
    // Dark panel with gold accent border
    const darkGrad = ctx.createLinearGradient(rightX, panel2Y, rightX, panel2Y + panel2Height);
    darkGrad.addColorStop(0, 'rgba(16, 40, 61, 0.98)');
    darkGrad.addColorStop(1, 'rgba(7, 24, 39, 0.98)');
    
    ctx.fillStyle = darkGrad;
    this.roundRect(ctx, rightX, panel2Y, rightWidth, panel2Height, 16);
    ctx.fill();
    
    ctx.strokeStyle = 'rgba(255, 213, 47, 0.5)';
    ctx.lineWidth = 2;
    this.roundRect(ctx, rightX, panel2Y, rightWidth, panel2Height, 16);
    ctx.stroke();

    // Gold top accent
    ctx.fillStyle = '#FFD52F';
    ctx.fillRect(rightX, panel2Y, rightWidth, 3);

    ctx.fillStyle = '#FFD52F';
    ctx.font = 'italic 900 24px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('UPGRADE PATH & PRIORITIES', rightX + 24, panel2Y + 20);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '500 19px "Inter", sans-serif';
    this.wrapText(ctx, data.panel2 || '', rightX + 24, panel2Y + 68, rightWidth - 48, 26);

    // ========== POSITIVE STAT BOOST BANNER (Lime Green) ==========
    const statY = contentY + 470;
    const statHeight = 80;
    
    const statGrad = ctx.createLinearGradient(rightX, statY, rightX, statY + statHeight);
    statGrad.addColorStop(0, 'rgba(7, 24, 39, 0.98)');
    statGrad.addColorStop(1, 'rgba(4, 13, 22, 0.98)');
    
    ctx.fillStyle = statGrad;
    this.roundRect(ctx, rightX, statY, rightWidth, statHeight, 12);
    ctx.fill();
    
    ctx.strokeStyle = '#A5ED28';
    ctx.lineWidth = 3;
    this.roundRect(ctx, rightX, statY, rightWidth, statHeight, 12);
    ctx.stroke();

    // Inner glow effect
    ctx.strokeStyle = 'rgba(165, 237, 40, 0.3)';
    ctx.lineWidth = 1;
    this.roundRect(ctx, rightX + 4, statY + 4, rightWidth - 8, statHeight - 8, 8);
    ctx.stroke();

    // Stat text with arrow indicators
    ctx.fillStyle = '#A5ED28';
    ctx.font = 'italic 900 28px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(165, 237, 40, 0.5)';
    ctx.shadowBlur = 15;
    ctx.fillText(`▲ ${data.statBoost || '+28.4% STAT MULTIPLIER'} ▲`, rightX + rightWidth / 2, statY + statHeight / 2);
    ctx.shadowBlur = 0;

    // ========== KEY TAKEAWAY CONTAINER ==========
    const takeawayY = contentY + 565;
    const takeawayHeight = 145;
    
    // Cream panel
    const takeawayGrad = ctx.createLinearGradient(rightX, takeawayY, rightX, takeawayY + takeawayHeight);
    takeawayGrad.addColorStop(0, '#FFF1DF');
    takeawayGrad.addColorStop(1, '#F5E3D0');
    
    ctx.fillStyle = takeawayGrad;
    this.roundRect(ctx, rightX, takeawayY, rightWidth, takeawayHeight, 12);
    ctx.fill();
    
    // Gold border
    ctx.strokeStyle = '#FFD52F';
    ctx.lineWidth = 4;
    this.roundRect(ctx, rightX, takeawayY, rightWidth, takeawayHeight, 12);
    ctx.stroke();

    // Gold header bar
    const headerHeight = 42;
    ctx.fillStyle = '#FFB51C';
    this.roundRect(ctx, rightX, takeawayY, rightWidth, headerHeight, { tl: 12, tr: 12, bl: 0, br: 0 });
    ctx.fill();

    ctx.fillStyle = '#040d16';
    ctx.font = 'italic 900 24px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(data.takeawayTitle || 'KEY TAKEAWAY', rightX + rightWidth / 2, takeawayY + headerHeight / 2);

    // Takeaway text
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 18px "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    this.wrapText(ctx, data.takeawayText || '', rightX + 20, takeawayY + headerHeight + 16, rightWidth - 40, 24);
  }

  drawWarningBanner(ctx, width, data) {
    const warnY = 950;
    const warnHeight = 65;
    
    // Red banner
    const warnGrad = ctx.createLinearGradient(40, warnY, 40, warnY + warnHeight);
    warnGrad.addColorStop(0, '#650909');
    warnGrad.addColorStop(0.5, '#B51212');
    warnGrad.addColorStop(1, '#650909');
    
    ctx.fillStyle = warnGrad;
    ctx.fillRect(40, warnY, width - 80, warnHeight);
    
    // Gold border
    ctx.strokeStyle = '#F32626';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, warnY, width - 80, warnHeight);

    // Corner accents
    ctx.strokeStyle = '#FFD52F';
    ctx.lineWidth = 2;
    const cs = 15;
    // Top-left
    ctx.beginPath();
    ctx.moveTo(40, warnY + cs);
    ctx.lineTo(40, warnY);
    ctx.lineTo(40 + cs, warnY);
    ctx.stroke();
    // Top-right
    ctx.beginPath();
    ctx.moveTo(width - 40 - cs, warnY);
    ctx.lineTo(width - 40, warnY);
    ctx.lineTo(width - 40, warnY + cs);
    ctx.stroke();
    // Bottom-left
    ctx.beginPath();
    ctx.moveTo(40, warnY + warnHeight - cs);
    ctx.lineTo(40, warnY + warnHeight);
    ctx.lineTo(40 + cs, warnY + warnHeight);
    ctx.stroke();
    // Bottom-right
    ctx.beginPath();
    ctx.moveTo(width - 40 - cs, warnY + warnHeight);
    ctx.lineTo(width - 40, warnY + warnHeight);
    ctx.lineTo(width - 40, warnY + warnHeight - cs);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'italic 800 24px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;
    ctx.fillText(data.warningText || 'IMPORTANT: Verify all equipment values in-game prior to staging.', width / 2, warnY + warnHeight / 2);
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
  }

  drawWatermark(ctx, width, data) {
    const wmY = 1050;
    const wmText = data.watermark || '541 • PRIMΣ';
    
    ctx.font = 'italic 900 38px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const textMetrics = ctx.measureText(wmText);
    const textWidth = textMetrics.width;
    const lineOffset = textWidth / 2 + 30;

    // Metallic side rule bars with gradient
    const ruleGrad = ctx.createLinearGradient(
      width / 2 - lineOffset - 140, wmY - 10,
      width / 2 + lineOffset + 140, wmY - 10
    );
    ruleGrad.addColorStop(0, '#FFD52F');
    ruleGrad.addColorStop(0.5, '#FFB51C');
    ruleGrad.addColorStop(1, '#FFD52F');

    ctx.strokeStyle = ruleGrad;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    // Left rule line
    ctx.beginPath();
    ctx.moveTo(width / 2 - lineOffset - 140, wmY - 10);
    ctx.lineTo(width / 2 - lineOffset, wmY - 10);
    ctx.stroke();

    // Right rule line
    ctx.beginPath();
    ctx.moveTo(width / 2 + lineOffset, wmY - 10);
    ctx.lineTo(width / 2 + lineOffset + 140, wmY - 10);
    ctx.stroke();

    // Small gold squares at ends
    ctx.fillStyle = '#FFD52F';
    const sqSize = 6;
    const positions = [
      width / 2 - lineOffset - 140,
      width / 2 - lineOffset,
      width / 2 + lineOffset,
      width / 2 + lineOffset + 140
    ];
    positions.forEach(x => {
      ctx.fillRect(x - sqSize/2, wmY - 10 - sqSize/2, sqSize, sqSize);
    });

    // Watermark Text
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(255, 213, 47, 0.6)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 2;
    ctx.fillText(wmText, width / 2, wmY);
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Sub watermark credit
    ctx.font = '600 16px "Inter", sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('Dark War Survival Visual Infographic Guide Series', width / 2, wmY + 32);

    // Bottom decorative line
    ctx.strokeStyle = 'rgba(255, 213, 47, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 200, height - 30);
    ctx.lineTo(width / 2 + 200, height - 30);
    ctx.stroke();
  }

  // ========== HELPER METHODS ==========

  roundRect(ctx, x, y, width, height, radius) {
    if (typeof radius === 'number') {
      radius = { tl: radius, tr: radius, bl: radius, br: radius };
    }
    const { tl = 0, tr = 0, bl = 0, br = 0 } = radius;
    
    ctx.beginPath();
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + width - tr, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + tr);
    ctx.lineTo(x + width, y + height - br);
    ctx.quadraticCurveTo(x + width, y + height, x + width - br, y + height);
    ctx.lineTo(x + bl, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - bl);
    ctx.lineTo(x, y + tl);
    ctx.quadraticCurveTo(x, y, x + tl, y);
    ctx.closePath();
  }

  wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    if (!text) return;
    
    const words = text.split(' ');
    let line = '';
    let currentY = y;
    const maxLines = 8; // Prevent overflow

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, currentY);
        line = words[n] + ' ';
        currentY += lineHeight;
        if (currentY - y > maxLines * lineHeight) break;
      } else {
        line = testLine;
      }
    }
    if (currentY - y <= maxLines * lineHeight) {
      ctx.fillText(line, x, currentY);
    }
  }

  // ========== EXPORT HELPERS ==========
  
  exportHighRes(scale = 2) {
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = 1254 * scale;
    exportCanvas.height = 1254 * scale;
    const ctx = exportCanvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.drawImage(this.canvas, 0, 0);
    return exportCanvas;
  }

  toDataURL(type = 'image/png', quality = 1.0) {
    return this.canvas.toDataURL(type, quality);
  }

  toBlob(callback, type = 'image/png', quality = 1.0) {
    this.canvas.toBlob(callback, type, quality);
  }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DWCanvasRenderer;
}