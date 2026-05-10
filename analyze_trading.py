import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np

# Load datasets
hist_df = pd.read_csv('historical_data.csv')
sentiment_df = pd.read_csv('fear_greed_index.csv')

# Preprocess Historical Data
hist_df['date'] = pd.to_datetime(hist_df['Timestamp IST'], format='%d-%m-%Y %H:%M', errors='coerce').dt.date
hist_df['date'] = pd.to_datetime(hist_df['date'])
hist_df['Closed PnL'] = pd.to_numeric(hist_df['Closed PnL'], errors='coerce').fillna(0)
hist_df['Size USD'] = pd.to_numeric(hist_df['Size USD'], errors='coerce').fillna(0)

# Preprocess Sentiment Data
sentiment_df['date'] = pd.to_datetime(sentiment_df['date'])

# Merge
df = pd.merge(hist_df, sentiment_df, on='date', how='inner')
df['is_win'] = df['Closed PnL'] > 0

# 1. Top Traders Analysis
top_traders = df.groupby('Account')['Closed PnL'].sum().sort_values(ascending=False).head(10).index
top_traders_df = df[df['Account'].isin(top_traders)]

top_trader_sentiment = top_traders_df.groupby(['Account', 'classification']).agg({
    'Closed PnL': 'sum',
    'Trade ID': 'count'
}).reset_index()
top_trader_sentiment.to_csv('top_traders_by_sentiment.csv', index=False)

# 2. Coin Performance by Sentiment
coin_sentiment = df.groupby(['Coin', 'classification']).agg({
    'Closed PnL': 'sum',
    'Trade ID': 'count'
}).reset_index()
# Filter for most traded coins
top_coins = df['Coin'].value_counts().head(10).index
coin_sentiment = coin_sentiment[coin_sentiment['Coin'].isin(top_coins)]
coin_sentiment.to_csv('coin_performance_by_sentiment.csv', index=False)

# 3. Correlation between Sentiment Value and PnL/Size
correlation_data = df[['value', 'Closed PnL', 'Size USD', 'Fee']].corr()
correlation_data.to_csv('metrics_correlation.csv')

# 4. Aggregated Stats for Final Report
final_stats = df.groupby('classification').agg({
    'Closed PnL': ['mean', 'sum', 'std'],
    'is_win': 'mean',
    'Size USD': 'mean',
    'Fee': 'mean'
}).reset_index()
final_stats.to_csv('final_aggregated_stats.csv', index=False)

# Visualization
plt.figure(figsize=(12, 6))
sns.boxplot(data=df, x='classification', y='Closed PnL', showfliers=False)
plt.title('PnL Distribution by Sentiment (Outliers Hidden)')
plt.savefig('pnl_distribution_box.png')

plt.figure(figsize=(14, 8))
top_trader_plot = top_trader_sentiment.pivot(index='Account', columns='classification', values='Closed PnL').fillna(0)
top_trader_plot.plot(kind='bar', stacked=True, figsize=(14, 8))
plt.title('Top 10 Traders PnL Split by Sentiment')
plt.ylabel('Total PnL')
plt.xticks(rotation=45, ha='right')
plt.tight_layout()
plt.savefig('top_traders_pnl_split.png')

print("Advanced analysis complete.")
