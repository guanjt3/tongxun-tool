// 产品库数据
const productLibrary = [
    {
        id: 1,
        name: "畅享套餐",
        fee: 58,
        data: 20,
        voice: 200,
        broadband: 100
    },
    {
        id: 2,
        name: "优享套餐",
        fee: 78,
        data: 40,
        voice: 300,
        broadband: 200
    },
    {
        id: 3,
        name: "尊享套餐",
        fee: 98,
        data: 60,
        voice: 400,
        broadband: 300
    },
    {
        id: 4,
        name: "全球通套餐",
        fee: 128,
        data: 80,
        voice: 500,
        broadband: 500
    },
    {
        id: 5,
        name: "5G套餐",
        fee: 158,
        data: 100,
        voice: 600,
        broadband: 1000
    },
    {
        id: 6,
        name: "基础套餐",
        fee: 38,
        data: 10,
        voice: 100,
        broadband: 50
    }
];

// 选择的产品
let selectedProducts = [];

// DOM元素
const currentNameInput = document.getElementById('current-name');
const currentFeeInput = document.getElementById('current-fee');
const currentDataInput = document.getElementById('current-data');
const currentVoiceInput = document.getElementById('current-voice');
const currentBroadbandInput = document.getElementById('current-broadband');
const productList = document.getElementById('product-list');
const comparisonTable = document.getElementById('comparison-table');

// 家庭年通信费用对比元素
const familyMembersInput = document.getElementById('family-members');
const familyFeesContainer = document.getElementById('family-fees');
const compareYearsSelect = document.getElementById('compare-years');
const familyComparisonContainer = document.getElementById('family-comparison');

// 初始化页面
function init() {
    renderProductList();
    updateComparisonTable();
    updateFamilyFees();
    updateFamilyComparison();
    
    // 添加输入事件监听器
    currentNameInput.addEventListener('input', updateComparisonTable);
    currentFeeInput.addEventListener('input', updateComparisonTable);
    currentDataInput.addEventListener('input', updateComparisonTable);
    currentVoiceInput.addEventListener('input', updateComparisonTable);
    currentBroadbandInput.addEventListener('input', updateComparisonTable);
    
    // 家庭年通信费用对比事件监听器
    familyMembersInput.addEventListener('change', updateFamilyFees);
    compareYearsSelect.addEventListener('change', updateFamilyComparison);
}

// 更新家庭成员月费输入框
function updateFamilyFees() {
    const familyMembers = parseInt(familyMembersInput.value) || 1;
    familyFeesContainer.innerHTML = '';
    
    for (let i = 1; i <= familyMembers; i++) {
        const feeItem = document.createElement('div');
        feeItem.className = 'family-fee-item';
        feeItem.innerHTML = `
            <label for="family-fee-${i}">成员${i}月费：</label>
            <input type="number" id="family-fee-${i}" placeholder="请输入月费" step="0.01" min="0" inputmode="decimal">
        `;
        familyFeesContainer.appendChild(feeItem);
        
        // 添加输入事件监听器
        const feeInput = document.getElementById(`family-fee-${i}`);
        feeInput.addEventListener('input', updateFamilyComparison);
    }
}

// 更新家庭年通信费用对比
function updateFamilyComparison() {
    const familyMembers = parseInt(familyMembersInput.value) || 1;
    const compareYears = parseInt(compareYearsSelect.value) || 1;
    
    // 计算当前家庭年通信费用
    let currentFamilyMonthlyFee = 0;
    for (let i = 1; i <= familyMembers; i++) {
        const feeInput = document.getElementById(`family-fee-${i}`);
        if (feeInput) {
            currentFamilyMonthlyFee += parseFloat(feeInput.value) || 0;
        }
    }
    const currentFamilyYearlyFee = currentFamilyMonthlyFee * 12;
    const currentFamilyTotalFee = currentFamilyYearlyFee * compareYears;
    
    // 获取当前套餐数据
    const currentPlan = {
        name: currentNameInput.value || '当前套餐',
        fee: parseFloat(currentFeeInput.value) || 0,
        data: parseFloat(currentDataInput.value) || 0,
        voice: parseFloat(currentVoiceInput.value) || 0,
        broadband: parseFloat(currentBroadbandInput.value) || 0
    };
    
    // 获取选择的产品数据
    const productsToCompare = [currentPlan];
    selectedProducts.forEach(id => {
        const product = productLibrary.find(p => p.id === id);
        if (product) {
            productsToCompare.push(product);
        }
    });
    
    // 生成家庭年通信费用对比
    familyComparisonContainer.innerHTML = '';
    
    if (productsToCompare.length > 0) {
        const comparisonDiv = document.createElement('div');
        comparisonDiv.innerHTML = `<h3>家庭${compareYears}年通信费用对比</h3>`;
        
        const table = document.createElement('table');
        
        // 表头
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        headerRow.innerHTML = '<th>套餐名称</th>';
        headerRow.innerHTML += '<th>单月费用（元）</th>';
        headerRow.innerHTML += '<th>家庭月费用（元）</th>';
        headerRow.innerHTML += '<th>家庭年费用（元）</th>';
        headerRow.innerHTML += `<th>家庭${compareYears}年总费用（元）</th>`;
        if (productsToCompare.length > 1) {
            headerRow.innerHTML += '<th>节省费用（元）</th>';
        }
        thead.appendChild(headerRow);
        table.appendChild(thead);
        
        // 表格内容
        const tbody = document.createElement('tbody');
        
        // 添加说明行
        const infoRow = document.createElement('tr');
        infoRow.innerHTML = `<td colspan="${productsToCompare.length > 1 ? 6 : 5}" style="text-align: center; font-size: 12px; color: #666; padding: 8px;">注：当前套餐家庭月费用为所有成员月费用总和，对比产品家庭月费用为产品套餐月费</td>`;
        tbody.appendChild(infoRow);
        
        productsToCompare.forEach((product, index) => {
            const productMonthlyFee = product.fee;
            // 对于当前套餐，家庭月费用是汇总成员的月费用；对于对比产品，家庭月费用就是产品的套餐月费
            const productFamilyMonthlyFee = index === 0 ? currentFamilyMonthlyFee : productMonthlyFee;
            const productFamilyYearlyFee = productFamilyMonthlyFee * 12;
            const productFamilyTotalFee = productFamilyYearlyFee * compareYears;
            
            const row = document.createElement('tr');
            row.innerHTML = `<td>${product.name}</td>`;
            row.innerHTML += `<td>${productMonthlyFee}</td>`;
            row.innerHTML += `<td>${productFamilyMonthlyFee}</td>`;
            row.innerHTML += `<td>${productFamilyYearlyFee}</td>`;
            row.innerHTML += `<td>${productFamilyTotalFee}</td>`;
            
            if (productsToCompare.length > 1 && index > 0) {
                const savings = currentFamilyTotalFee - productFamilyTotalFee;
                const savingsClass = savings > 0 ? 'savings' : '';
                row.innerHTML += `<td class="${savingsClass}">${savings > 0 ? '+' : ''}${savings}</td>`;
            }
            
            if (index === 0) {
                row.className = 'total';
            }
            
            tbody.appendChild(row);
        });
        
        table.appendChild(tbody);
        comparisonDiv.appendChild(table);
        familyComparisonContainer.appendChild(comparisonDiv);
    }
}

// 渲染产品列表
function renderProductList() {
    productList.innerHTML = '';
    
    productLibrary.forEach(product => {
        const productItem = document.createElement('div');
        productItem.className = `product-item ${selectedProducts.includes(product.id) ? 'selected' : ''}`;
        productItem.dataset.id = product.id;
        
        productItem.innerHTML = `
            <h3>${product.name}</h3>
            <p>月费：${product.fee}元</p>
            <p>流量：${product.data}GB</p>
            <p>语音：${product.voice}分钟</p>
            <p>宽带：${product.broadband}兆</p>
        `;
        
        productItem.addEventListener('click', () => toggleProductSelection(product.id));
        productList.appendChild(productItem);
    });
}

// 切换产品选择状态
function toggleProductSelection(productId) {
    const index = selectedProducts.indexOf(productId);
    if (index > -1) {
        selectedProducts.splice(index, 1);
    } else {
        selectedProducts.push(productId);
    }
    renderProductList();
    updateComparisonTable();
    updateFamilyComparison();
}

// 更新对比表格
function updateComparisonTable() {
    // 获取当前套餐数据
    const currentPlan = {
        name: currentNameInput.value || '当前套餐',
        fee: parseFloat(currentFeeInput.value) || 0,
        data: parseFloat(currentDataInput.value) || 0,
        voice: parseFloat(currentVoiceInput.value) || 0,
        broadband: parseFloat(currentBroadbandInput.value) || 0
    };
    
    // 获取选择的产品数据
    const productsToCompare = [currentPlan];
    selectedProducts.forEach(id => {
        const product = productLibrary.find(p => p.id === id);
        if (product) {
            productsToCompare.push(product);
        }
    });
    
    // 生成对比表格
    comparisonTable.innerHTML = '';
    
    if (productsToCompare.length > 0) {
        // 生成图形对比
        generateGraphComparison(productsToCompare);
        
        const table = document.createElement('table');
        
        // 表头
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        headerRow.innerHTML = '<th>项目</th>';
        productsToCompare.forEach(plan => {
            headerRow.innerHTML += `<th>${plan.name}</th>`;
        });
        // 添加差值列
        if (productsToCompare.length > 1) {
            headerRow.innerHTML += '<th>与当前套餐差值</th>';
        }
        thead.appendChild(headerRow);
        table.appendChild(thead);
        
        // 表格内容
        const tbody = document.createElement('tbody');
        
        // 月费
        const feeRow = document.createElement('tr');
        feeRow.innerHTML = '<td>月费（元）</td>';
        const fees = productsToCompare.map(p => p.fee);
        const minFee = Math.min(...fees);
        productsToCompare.forEach((plan, index) => {
            feeRow.innerHTML += `<td ${plan.fee === minFee ? 'class="highlight"' : ''}>${plan.fee}</td>`;
        });
        // 添加月费差值
        if (productsToCompare.length > 1) {
            feeRow.innerHTML += '<td></td>';
            for (let i = 1; i < productsToCompare.length; i++) {
                const diff = productsToCompare[i].fee - currentPlan.fee;
                const diffClass = diff < 0 ? 'highlight' : diff > 0 ? 'text-red' : '';
                feeRow.innerHTML += `<td class="${diffClass}">${diff > 0 ? '+' : ''}${diff}</td>`;
            }
        }
        tbody.appendChild(feeRow);
        
        // 流量
        const dataRow = document.createElement('tr');
        dataRow.innerHTML = '<td>流量（GB）</td>';
        const datas = productsToCompare.map(p => p.data);
        const maxData = Math.max(...datas);
        productsToCompare.forEach(plan => {
            dataRow.innerHTML += `<td ${plan.data === maxData ? 'class="highlight"' : ''}>${plan.data}</td>`;
        });
        // 添加流量差值
        if (productsToCompare.length > 1) {
            dataRow.innerHTML += '<td></td>';
            for (let i = 1; i < productsToCompare.length; i++) {
                const diff = productsToCompare[i].data - currentPlan.data;
                const diffClass = diff > 0 ? 'highlight' : diff < 0 ? 'text-red' : '';
                dataRow.innerHTML += `<td class="${diffClass}">${diff > 0 ? '+' : ''}${diff}</td>`;
            }
        }
        tbody.appendChild(dataRow);
        
        // 语音
        const voiceRow = document.createElement('tr');
        voiceRow.innerHTML = '<td>语音（分钟）</td>';
        const voices = productsToCompare.map(p => p.voice);
        const maxVoice = Math.max(...voices);
        productsToCompare.forEach(plan => {
            voiceRow.innerHTML += `<td ${plan.voice === maxVoice ? 'class="highlight"' : ''}>${plan.voice}</td>`;
        });
        // 添加语音差值
        if (productsToCompare.length > 1) {
            voiceRow.innerHTML += '<td></td>';
            for (let i = 1; i < productsToCompare.length; i++) {
                const diff = productsToCompare[i].voice - currentPlan.voice;
                const diffClass = diff > 0 ? 'highlight' : diff < 0 ? 'text-red' : '';
                voiceRow.innerHTML += `<td class="${diffClass}">${diff > 0 ? '+' : ''}${diff}</td>`;
            }
        }
        tbody.appendChild(voiceRow);
        
        // 宽带
        const broadbandRow = document.createElement('tr');
        broadbandRow.innerHTML = '<td>宽带（兆）</td>';
        const broadbands = productsToCompare.map(p => p.broadband);
        const maxBroadband = Math.max(...broadbands);
        productsToCompare.forEach(plan => {
            broadbandRow.innerHTML += `<td ${plan.broadband === maxBroadband ? 'class="highlight"' : ''}>${plan.broadband}</td>`;
        });
        // 添加宽带差值
        if (productsToCompare.length > 1) {
            broadbandRow.innerHTML += '<td></td>';
            for (let i = 1; i < productsToCompare.length; i++) {
                const diff = productsToCompare[i].broadband - currentPlan.broadband;
                const diffClass = diff > 0 ? 'highlight' : diff < 0 ? 'text-red' : '';
                broadbandRow.innerHTML += `<td class="${diffClass}">${diff > 0 ? '+' : ''}${diff}</td>`;
            }
        }
        tbody.appendChild(broadbandRow);
        
        table.appendChild(tbody);
        comparisonTable.appendChild(table);
    }
}

// 生成图形对比
function generateGraphComparison(products) {
    if (products.length < 2) return;
    
    const graphContainer = document.createElement('div');
    graphContainer.className = 'graph-container';
    
    // 创建产品卡片对比
    const productCards = document.createElement('div');
    productCards.className = 'product-cards';
    
    products.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = `product-card ${index === 0 ? 'current-plan' : 'comparison-plan'}`;
        
        // 计算推荐指数
        let recommendationScore = 0;
        if (index > 0) {
            // 月费越低得分越高
            const feeScore = (products[0].fee - product.fee) / products[0].fee * 30;
            // 流量越多得分越高
            const dataScore = (product.data - products[0].data) / products[0].data * 25;
            // 语音越多得分越高
            const voiceScore = (product.voice - products[0].voice) / products[0].voice * 20;
            // 宽带越多得分越高
            const broadbandScore = (product.broadband - products[0].broadband) / products[0].broadband * 25;
            
            recommendationScore = Math.max(0, Math.round(feeScore + dataScore + voiceScore + broadbandScore));
        }
        
        card.innerHTML = `
            <h3>${product.name} ${index > 0 && recommendationScore > 70 ? '<span class="recommended">推荐</span>' : ''}</h3>
            ${index > 0 ? `<div class="recommendation-score">推荐指数: ${recommendationScore}%</div>` : ''}
            <div class="card-details">
                <div class="detail-item">
                    <span class="detail-label">月费</span>
                    <span class="detail-value fee">${product.fee}元</span>
                    ${index > 0 ? `<span class="detail-diff ${product.fee < products[0].fee ? 'positive' : product.fee > products[0].fee ? 'negative' : 'neutral'}">${product.fee < products[0].fee ? '↓' : product.fee > products[0].fee ? '↑' : '='}${Math.abs(product.fee - products[0].fee)}</span>` : ''}
                </div>
                <div class="detail-item">
                    <span class="detail-label">流量</span>
                    <span class="detail-value data">${product.data}GB</span>
                    ${index > 0 ? `<span class="detail-diff ${product.data > products[0].data ? 'positive' : product.data < products[0].data ? 'negative' : 'neutral'}">${product.data > products[0].data ? '↑' : product.data < products[0].data ? '↓' : '='}${Math.abs(product.data - products[0].data)}</span>` : ''}
                </div>
                <div class="detail-item">
                    <span class="detail-label">语音</span>
                    <span class="detail-value voice">${product.voice}分钟</span>
                    ${index > 0 ? `<span class="detail-diff ${product.voice > products[0].voice ? 'positive' : product.voice < products[0].voice ? 'negative' : 'neutral'}">${product.voice > products[0].voice ? '↑' : product.voice < products[0].voice ? '↓' : '='}${Math.abs(product.voice - products[0].voice)}</span>` : ''}
                </div>
                <div class="detail-item">
                    <span class="detail-label">宽带</span>
                    <span class="detail-value broadband">${product.broadband}兆</span>
                    ${index > 0 ? `<span class="detail-diff ${product.broadband > products[0].broadband ? 'positive' : product.broadband < products[0].broadband ? 'negative' : 'neutral'}">${product.broadband > products[0].broadband ? '↑' : product.broadband < products[0].broadband ? '↓' : '='}${Math.abs(product.broadband - products[0].broadband)}</span>` : ''}
                </div>
            </div>
        `;
        
        productCards.appendChild(card);
    });
    
    graphContainer.appendChild(productCards);
    
    // 创建雷达图对比
    const radarContainer = document.createElement('div');
    radarContainer.className = 'radar-container';
    
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const radarCanvas = document.createElement('canvas');
    radarCanvas.width = isMobile ? 400 : 600;
    radarCanvas.height = isMobile ? 300 : 400;
    radarContainer.appendChild(radarCanvas);
    
    const ctx = radarCanvas.getContext('2d');
    
    // 绘制雷达图
    drawRadarChart(ctx, products);
    
    graphContainer.appendChild(radarContainer);
    
    comparisonTable.appendChild(graphContainer);
}

// 绘制雷达图
function drawRadarChart(ctx, products) {
    // 根据设备类型调整画布大小
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const centerX = isMobile ? 200 : 300;
    const centerY = isMobile ? 150 : 200;
    const radius = isMobile ? 100 : 150;
    const labels = ['月费', '流量', '语音', '宽带'];
    const dataTypes = ['fee', 'data', 'voice', 'broadband'];
    const colors = ['#1a73e8', '#34a853', '#fbbc05', '#ea4335'];
    
    // 计算各数据类型的最大值
    const maxValues = {};
    dataTypes.forEach(type => {
        maxValues[type] = Math.max(...products.map(p => p[type]));
    });
    
    // 绘制网格
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    
    // 减少网格层数以提高性能
    const gridLevels = isMobile ? 3 : 5;
    for (let i = 1; i <= gridLevels; i++) {
        ctx.beginPath();
        const r = radius * i / gridLevels;
        for (let j = 0; j < 4; j++) {
            const angle = (Math.PI / 2) + (j * Math.PI / 2);
            const x = centerX + r * Math.cos(angle);
            const y = centerY - r * Math.sin(angle);
            
            if (j === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.closePath();
        ctx.stroke();
    }
    
    // 绘制轴线
    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const angle = (Math.PI / 2) + (i * Math.PI / 2);
        const x = centerX + radius * Math.cos(angle);
        const y = centerY - radius * Math.sin(angle);
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.stroke();
        
        // 绘制标签
        ctx.fillStyle = '#333';
        ctx.font = `${isMobile ? '12' : '14'}px Arial`;
        ctx.textAlign = 'center';
        ctx.fillText(labels[i], x, y + (i % 2 === 0 ? 15 : -8));
    }
    
    // 绘制数据
    products.forEach((product, index) => {
        ctx.beginPath();
        ctx.fillStyle = `${colors[index % colors.length]}80`;
        ctx.strokeStyle = colors[index % colors.length];
        ctx.lineWidth = isMobile ? 1.5 : 2;
        
        dataTypes.forEach((type, i) => {
            const value = product[type];
            const maxValue = maxValues[type];
            const normalizedValue = value / maxValue;
            const angle = (Math.PI / 2) + (i * Math.PI / 2);
            const r = radius * normalizedValue;
            const x = centerX + r * Math.cos(angle);
            const y = centerY - r * Math.sin(angle);
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    });
    
    // 绘制图例
    const legendX = isMobile ? 30 : 50;
    const legendY = isMobile ? 280 : 350;
    const legendSpacing = isMobile ? 100 : 150;
    
    products.forEach((product, index) => {
        ctx.fillStyle = colors[index % colors.length];
        ctx.fillRect(legendX + index * legendSpacing, legendY, 12, 12);
        
        ctx.fillStyle = '#333';
        ctx.font = `${isMobile ? '10' : '12'}px Arial`;
        ctx.textAlign = 'left';
        ctx.fillText(product.name, legendX + index * legendSpacing + 20, legendY + 10);
    });
}

// 初始化
init();

// 保存对比结果图片
const saveButton = document.getElementById('save-button');
saveButton.addEventListener('click', async () => {
    // 显示加载提示
    const loading = document.createElement('div');
    loading.style.position = 'fixed';
    loading.style.top = '0';
    loading.style.left = '0';
    loading.style.width = '100%';
    loading.style.height = '100%';
    loading.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    loading.style.display = 'flex';
    loading.style.justifyContent = 'center';
    loading.style.alignItems = 'center';
    loading.style.zIndex = '9999';
    loading.innerHTML = '<div style="background: white; padding: 20px; border-radius: 10px; text-align: center;"><div style="font-size: 18px; font-weight: bold; margin-bottom: 10px;">正在生成图片...</div><div style="width: 40px; height: 40px; border: 4px solid #1a73e8; border-top: 4px solid transparent; border-radius: 50%; animation: spin 1s linear infinite;"></div></div>';
    loading.innerHTML += '<style>@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }</style>';
    document.body.appendChild(loading);
    
    try {
        // 获取页面中的实际内容，而不是创建新容器
        const container = document.querySelector('.container');
        
        // 确保容器可见
        const originalDisplay = container.style.display;
        container.style.display = 'block';
        
        // 等待DOM更新
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // 使用html2canvas捕获整个容器
        const canvas = await html2canvas(container, {
            scale: 2.0, // 提高缩放比例以获得更清晰的图片
            useCORS: true,
            logging: true,
            backgroundColor: '#ffffff',
            allowTaint: true,
            taintTest: false,
            scrollX: 0,
            scrollY: 0,
            windowWidth: container.scrollWidth,
            windowHeight: container.scrollHeight,
            x: 0,
            y: 0,
            width: container.scrollWidth,
            height: container.scrollHeight
        });
        
        // 恢复原始显示状态
        container.style.display = originalDisplay;
        
        // 将canvas转换为图片并下载
        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `套餐对比结果_${new Date().toISOString().slice(0, 10)}.png`;
        link.href = dataUrl;
        
        // 处理移动设备下载
        if (navigator.userAgent.match(/iPhone|iPad|iPod|Android/i)) {
            if (navigator.userAgent.match(/iPhone|iPad|iPod/i)) {
                // iOS设备：打开新窗口显示图片，让用户长按保存
                const newWindow = window.open();
                newWindow.document.write('<img src="' + dataUrl + '" style="width: 100%; height: auto;"/>');
                newWindow.document.close();
                alert('请长按图片保存到相册');
            } else {
                // Android设备：直接触发下载
                link.click();
            }
        } else {
            // 桌面设备：直接下载
            link.click();
        }
        
        // 显示保存成功提示
        if (!navigator.userAgent.match(/iPhone|iPad|iPod/i)) {
            alert('对比结果已保存为图片！');
        }
    } catch (error) {
        console.error('保存图片失败:', error);
        alert('保存图片失败，请重试');
    } finally {
        // 移除加载提示
        if (loading && loading.parentNode) {
            document.body.removeChild(loading);
        }
    }
});