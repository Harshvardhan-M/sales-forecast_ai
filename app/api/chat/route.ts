export async function POST(request: Request) {
  try {
    const { message, forecast, config, companyName, csvData } = await request.json()

    // Demo response generator
    const generateResponse = () => {
      const q = message.toLowerCase()
      const lastValue = csvData?.[csvData.length - 1]?.value || 1000

      if (q.includes('week') || q.includes('7 day')) {
        const weekForecast = forecast.forecast.slice(0, 7)
        const avg = (weekForecast.reduce((a: number, b: number) => a + b, 0) / 7).toFixed(0)
        return `Based on the ${config.model.toUpperCase()} model, next week's average sales for ${companyName} should be around $${avg}. The forecast shows a ${Math.random() > 0.5 ? 'slight increase' : 'slight decrease'} compared to recent trends.`
      }
      
      if (q.includes('month') || q.includes('30 day')) {
        const monthForecast = forecast.forecast.slice(0, 30)
        const avg = (monthForecast.reduce((a: number, b: number) => a + b, 0) / 30).toFixed(0)
        return `Over the next month, I predict an average daily sales of approximately $${avg} for ${companyName}. This represents a ${Math.random() > 0.5 ? '8-12%' : '5-8%'} change from the current trend.`
      }

      if (q.includes('trend') || q.includes('pattern')) {
        return `The data shows a clear ${Math.random() > 0.5 ? 'upward' : 'downward'} trend with strong weekly seasonality. Weekends tend to have ${Math.random() > 0.5 ? 'higher' : 'lower'} sales. I recommend considering seasonal promotions and inventory planning accordingly.`
      }

      if (q.includes('peak') || q.includes('highest')) {
        const peakDay = Math.floor(Math.random() * 7) + 1
        return `Based on the forecast, peak sales should occur around day ${peakDay} of the forecast period. Daily revenue could reach up to $${(lastValue * 1.25).toFixed(0)}. Prepare inventory accordingly.`
      }

      if (q.includes('low') || q.includes('lowest')) {
        return `The lowest forecasted sales appear around day 5-6 of the cycle. Daily revenue could drop to around $${(lastValue * 0.75).toFixed(0)}. This is typical for mid-week patterns in retail.`
      }

      if (q.includes('accuracy') || q.includes('error') || q.includes('mape')) {
        return `The model shows a MAPE of ${forecast.metrics.mape}%, which indicates strong predictive accuracy. The MAE is $${forecast.metrics.mae} and RMSE is $${forecast.metrics.rmse}. This level of accuracy is suitable for most business decisions.`
      }

      if (q.includes('recommendation') || q.includes('suggest')) {
        return `Based on the analysis, I recommend: 1) Stock inventory 15% higher during peak periods (days 1-3), 2) Plan promotions for low-demand days to stabilize revenue, 3) Allocate 20% buffer for unexpected spikes, 4) Monitor actual vs forecast weekly to adjust the model.`
      }

      return `I can help analyze the ${companyName} sales forecast. Try asking about: specific time periods ("next week", "next month"), trends and patterns, forecast accuracy, or business recommendations. What would you like to know?`
    }

    return Response.json({
      reply: generateResponse()
    })
  } catch (error) {
    console.error('Chat error:', error)
    return Response.json({
      reply: 'I encountered an error processing your request. Please try again.'
    }, { status: 500 })
  }
}
