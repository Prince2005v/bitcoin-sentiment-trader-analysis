import pandas as pd

# Load datasets
hist_df = pd.read_csv('historical_data.csv')
sentiment_df = pd.read_csv('fear_greed_index.csv')

# Preprocess
hist_df['date'] = pd.to_datetime(hist_df['Timestamp IST'], format='%d-%m-%Y %H:%M', errors='coerce').dt.date
hist_df['date'] = pd.to_datetime(hist_df['date'])
hist_df['Closed PnL'] = pd.to_numeric(hist_df['Closed PnL'], errors='coerce').fillna(0)
hist_df['Size USD'] = pd.to_numeric(hist_df['Size USD'], errors='coerce').fillna(0)
sentiment_df['date'] = pd.to_datetime(sentiment_df['date'])

# Merge
df = pd.merge(hist_df, sentiment_df, on='date', how='inner')
df['is_win'] = df['Closed PnL'] > 0

# Clean stats for dashboard
dashboard_stats = df.groupby('classification').agg({
    'Closed PnL': ['mean', 'sum'],
    'is_win': 'mean',
    'Size USD': 'mean'
}).reset_index()

# Flatten columns
dashboard_stats.columns = ['classification', 'avg_pnl', 'total_pnl', 'win_rate', 'avg_size']
dashboard_stats.to_csv('trading-dashboard/public/dashboard_stats.csv', index=False)

print("Dashboard data cleaned.")
