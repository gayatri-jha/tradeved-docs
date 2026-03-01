<details>
<summary><strong>On This Page</strong></summary>

- [What is Backtesting?](#what-is-backtesting)
- [Why Most Traders Fail Without Testing](#why-most-traders-fail-without-testing)
- [How to Create a Backtest](#how-to-create-a-backtest)
- [Defining Entry & Exit Rules](#defining-entry--exit-rules)
- [Risk & Position Sizing Configuration](#risk--position-sizing-configuration)
- [Understanding Backtest Metrics](#understanding-backtest-metrics)
- [Equity Curve & Drawdown Analysis](#equity-curve--drawdown-analysis)
- [Multi-Timeframe Testing](#multi-timeframe-testing)
- [Common Backtesting Mistakes](#common-backtesting-mistakes)
- [How Backtesting Connects to Other Products](#how-backtesting-connects-to-other-products)
- [Who Should Use Backtesting](#who-should-use-backtesting)
- [What Backtesting Is NOT](#what-backtesting-is-not)
- [Summary](#summary)
- [FAQs](#faqs)

</details>

---

## What is Backtesting?

Backtesting is TradeVed’s strategy validation engine.

It allows you to:

Define entry conditions

- Define exit rules

- Configure stop-loss logic

- Set position sizing

- Run strategy on historical data

- Analyze performance metrics

- Evaluate statistical viability

It transforms trading from:

Assumption-based strategy

into

Data-validated execution logic

Backtesting answers one core question:

      “Does this strategy have statistical edge?”

## Why Most Traders Fail Without Testing

Many traders:

- Assume strategies work after 2–3 wins

- Change rules after one loss

- Rely on social media setups

- Trade without measuring drawdown

- Ignore long-term expectancy

Without backtesting:

You cannot answer:

Is my win rate sustainable?

What is the worst historical drawdown?

Does this strategy fail in sideways markets?

Is my risk-reward ratio realistic?

How often do losing streaks occur?

Backtesting removes illusion.

It forces numbers.

## How to Create a Backtest

TradeVed Backtesting follows a structured flow:

1️⃣ Select Instrument

- Stock

- Index

- F&O contract

2️⃣ Select Timeframe

- 5 min

- 15 min

- 1 hour

- Daily

- etc.

3️⃣ Select Historical Range

- Last 3 months

- 1 year

- Custom range

4️⃣ Define Strategy Rules
5️⃣ Configure Risk Settings
6️⃣ Run Backtest
Results are generated automatically.

## Defining Entry & Exit Rules

You can define:

Entry Conditions:

- RSI crossover

- EMA crossover

- Breakout above high

- Volume spike

- Custom indicator logic

Exit Conditions:

Fixed target

- Indicator reversal

- Time-based exit

- Trailing stop

Conditions can be combined using:

- AND

- OR

Clear rules reduce discretion.

## Risk & Position Sizing Configuration

Backtesting supports structured risk control:

You can define:

- Fixed stop-loss

- % based stop-loss

- Fixed capital per trade

- % capital allocation

- Risk per trade %

This helps you simulate realistic execution.

Without risk settings, backtest results are misleading.

## Understanding Backtest Metrics

After running a backtest, TradeVed displays:

Win Rate

Percentage of profitable trades.

Risk-Reward Ratio

Average gain vs average loss.

Maximum Drawdown

Largest equity decline during testing.

Profit Factor

Total profit divided by total loss.

Expectancy

Average profit per trade over time.

Total Trades

Number of signals generated.

## Equity Curve & Drawdown Analysis

The Equity Curve shows how capital would have grown over time.

Smooth upward curves indicate consistency.

Large fluctuations indicate volatility.

Drawdown Analysis shows:

- Worst capital drop

- Duration of recovery

- Risk of psychological pressure

Understanding drawdown prevents unrealistic expectations.

## Multi-Timeframe Testing

A strategy may perform differently across timeframes.

For example:

Works well on daily charts

Fails on 5-minute charts

Testing multiple timeframes helps you:

Identify ideal execution timeframe

Avoid over-optimization

Detect unstable strategies

## Common Backtesting Mistakes

Avoid these:

Overfitting

Adding too many filters to improve past results.

Ignoring transaction costs

Brokerage and slippage matter.

Testing too short a time range

Small data = unreliable results.

Changing rules after every test

Stick to structured experimentation.

Confusing past performance with future guarantee

Backtesting improves probability, not certainty.

## How Backtesting Connects to Other Products

Backtesting is part of the systematic cycle:

Quest → Learn strategy concepts

Journal → Observe live execution behavior

Backtesting → Validate historical performance

Strategy Builder → Convert into rule-based logic

Paper Trading → Test in live market without capital

Risk Dashboard → Protect real capital

Backtesting bridges theory and execution.

## Who Should Use Backtesting

Backtesting is essential for:

Traders building structured strategies

Options sellers testing risk models

Intraday traders validating setups

Swing traders testing entry logic

Algo-oriented traders designing rule systems

If you trade without testing, you trade on belief.

## What Backtesting Is NOT

It is not:

A profit guarantee

A prediction engine

A signal provider

A shortcut to success

It is:

A statistical evaluation tool

A risk-awareness system

A strategy validation engine

## Summary

This page clarified:

Backtesting allows rule-based historical strategy testing.

It supports entry, exit, and risk configuration.

It generates statistical performance metrics.

It reveals drawdown and consistency patterns.

It reduces emotional bias.

If Quiz builds understanding

And Journal builds accountability

Backtesting builds validation

## FAQs

## FAQs

<details>
<summary><strong>Do I need coding knowledge to backtest?</strong></summary>

No. TradeVed supports structured rule-based configuration.

</details>

<details>
<summary><strong>Is backtesting accurate?</strong></summary>

It uses historical data, but real execution may differ due to slippage and liquidity.

</details>

<details>
<summary><strong>Can I test options strategies?</strong></summary>

If supported in your selected instrument module, yes.

</details>

<details>
<summary><strong>How much historical data should I test?</strong></summary>

Longer time ranges improve reliability.

</details>

<details>
<summary><strong>Should I directly trade a profitable backtest?</strong></summary>

Strongly recommended to paper trade before real capital deployment.

</details>

<details>
<summary><strong>Can I compare multiple strategies?</strong></summary>

Yes, strategies can be tested and evaluated independently.

</details>
