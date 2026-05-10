# Bitcoin Sentiment & Trader Performance Analysis

This project analyzes the relationship between Bitcoin Market Sentiment (Fear & Greed Index) and historical trading performance data from Hyperliquid. It includes an automated analysis pipeline and a premium React-based dashboard for visualizing insights.

## 🚀 Quick Start

1. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Download Data**:
   ```bash
   python download_gdrive.py <historical_data_id> historical_data.csv
   python download_gdrive.py <sentiment_data_id> fear_greed_index.csv
   ```

3. **Run Analysis**:
   ```bash
   python analyze_trading.py
   ```

4. **Launch Dashboard**:
   ```bash
   cd trading-dashboard
   npm install
   npm run dev
   ```

## 📊 Dashboard Preview

![Dashboard Screenshot](./screenshots/dashboard.png)

## 💡 Key Insights

### 1. The "Fear" Opportunity
*   **Observation**: Total PnL peaks during **Fear** phases ($3.35M).
*   **Insight**: Traders take their largest positions (Avg $7,816) during fear. This "conviction buying" during dips is the most significant driver of total wealth in the dataset.

### 2. Efficiency in Extreme Greed
*   **Observation**: **Extreme Greed** yields the highest win rate (46.5%) but the smallest trade sizes (Avg $3,112).
*   **Insight**: Professional traders pivot to high-precision, low-risk scalping as the market reaches a mania phase.

### 3. Contrarian Shorting
*   **Observation**: SELL trades in **Extreme Greed** have an Avg PnL of **$114.58**, compared to just $10.50 for BUY trades.
*   **Insight**: Shorting or selling into Extreme Greed (>75) is statistically 11x more profitable than chasing the pump.

### 4. Smart Money Patterns
*   **Contrarians**: Top traders (like `0x0833...`) make the majority of their profit in Fear cycles and actually reduce exposure or lose money in Greed.
*   **Asset Quality**: **BTC and ETH** act as primary accumulation targets during Fear, while speculative assets drive PnL during Greed phases.

## 📈 Output Graphs

Included in the `output_graphs/` directory:
- `pnl_by_sentiment.png`: Profit distribution across index levels.
- `win_rate_by_sentiment.png`: Success probability trends.
- `top_traders_pnl_split.png`: Whale behavior analysis.
- `pnl_distribution_box.png`: Risk/Reward volatility by sentiment.

## 🛠️ Project Structure

- `analyze_trading.py`: Main processing logic.
- `trading-dashboard/`: React + Vite web application.
- `output_graphs/`: Static visualizations generated from Python.
- `screenshots/`: UI previews of the project in action.
