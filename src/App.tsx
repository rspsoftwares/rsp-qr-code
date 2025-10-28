import React, { useState, useRef } from 'react'
import QRCode from 'qrcode'
import { Download, Copy, QrCode, Settings, Palette } from 'lucide-react'

interface QRCodeOptions {
  width: number
  margin: number
  color: {
    dark: string
    light: string
  }
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H'
}

function App() {
  const [text, setText] = useState('')
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showOptions, setShowOptions] = useState(false)
  const [options, setOptions] = useState<QRCodeOptions>({
    width: 256,
    margin: 4,
    color: {
      dark: '#000000',
      light: '#FFFFFF'
    },
    errorCorrectionLevel: 'M'
  })

  const canvasRef = useRef<HTMLCanvasElement>(null)

  const generateQRCode = async () => {
    if (!text.trim()) return

    setIsGenerating(true)
    try {
      const dataUrl = await QRCode.toDataURL(text, {
        width: options.width,
        margin: options.margin,
        color: {
          dark: options.color.dark,
          light: options.color.light
        },
        errorCorrectionLevel: options.errorCorrectionLevel
      })
      setQrCodeDataUrl(dataUrl)
    } catch (error) {
      console.error('Error generating QR code:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadQRCode = () => {
    if (!qrCodeDataUrl) return
    
    const link = document.createElement('a')
    link.download = 'qr-code.png'
    link.href = qrCodeDataUrl
    link.click()
  }

  const copyToClipboard = async () => {
    if (!qrCodeDataUrl) return
    
    try {
      const response = await fetch(qrCodeDataUrl)
      const blob = await response.blob()
      await navigator.clipboard.write([
        new ClipboardItem({
          [blob.type]: blob
        })
      ])
      alert('QR code copied to clipboard!')
    } catch (error) {
      console.error('Error copying to clipboard:', error)
    }
  }

  const handleColorChange = (type: 'dark' | 'light', value: string) => {
    setOptions(prev => ({
      ...prev,
      color: {
        ...prev.color,
        [type]: value
      }
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <QrCode className="w-12 h-12 text-primary-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-800">RSP QR Code Generator</h1>
          </div>
          <p className="text-lg text-gray-600">Generate beautiful QR codes for any text or URL</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Input</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Text or URL
                    </label>
                    <textarea
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="Enter text, URL, or any content..."
                      className="input-field h-24 resize-none"
                    />
                  </div>

                  <button
                    onClick={generateQRCode}
                    disabled={!text.trim() || isGenerating}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? 'Generating...' : 'Generate QR Code'}
                  </button>
                </div>
              </div>

              {/* Options Section */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-800">Options</h2>
                  <button
                    onClick={() => setShowOptions(!showOptions)}
                    className="flex items-center text-primary-600 hover:text-primary-700"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    {showOptions ? 'Hide' : 'Show'}
                  </button>
                </div>

                {showOptions && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Size: {options.width}px
                      </label>
                      <input
                        type="range"
                        min="128"
                        max="512"
                        step="32"
                        value={options.width}
                        onChange={(e) => setOptions(prev => ({ ...prev, width: parseInt(e.target.value) }))}
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Margin: {options.margin}px
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="8"
                        step="1"
                        value={options.margin}
                        onChange={(e) => setOptions(prev => ({ ...prev, margin: parseInt(e.target.value) }))}
                        className="w-full"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Dark Color
                        </label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="color"
                            value={options.color.dark}
                            onChange={(e) => handleColorChange('dark', e.target.value)}
                            className="w-10 h-10 rounded border"
                          />
                          <input
                            type="text"
                            value={options.color.dark}
                            onChange={(e) => handleColorChange('dark', e.target.value)}
                            className="input-field flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Light Color
                        </label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="color"
                            value={options.color.light}
                            onChange={(e) => handleColorChange('light', e.target.value)}
                            className="w-10 h-10 rounded border"
                          />
                          <input
                            type="text"
                            value={options.color.light}
                            onChange={(e) => handleColorChange('light', e.target.value)}
                            className="input-field flex-1"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Error Correction Level
                      </label>
                      <select
                        value={options.errorCorrectionLevel}
                        onChange={(e) => setOptions(prev => ({ ...prev, errorCorrectionLevel: e.target.value as any }))}
                        className="input-field"
                      >
                        <option value="L">Low (7%)</option>
                        <option value="M">Medium (15%)</option>
                        <option value="Q">Quartile (25%)</option>
                        <option value="H">High (30%)</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Output Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Generated QR Code</h2>
              
              <div className="space-y-4">
                {qrCodeDataUrl ? (
                  <>
                    <div className="flex justify-center">
                      <img
                        src={qrCodeDataUrl}
                        alt="Generated QR Code"
                        className="border-2 border-gray-200 rounded-lg"
                      />
                    </div>
                    
                    <div className="flex space-x-3">
                      <button
                        onClick={downloadQRCode}
                        className="btn-primary flex-1 flex items-center justify-center"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </button>
                      <button
                        onClick={copyToClipboard}
                        className="btn-secondary flex-1 flex items-center justify-center"
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                    <QrCode className="w-24 h-24 mb-4 opacity-20" />
                    <p className="text-lg">Your QR code will appear here</p>
                    <p className="text-sm">Enter some text and click generate</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p>Developed by RSP Education</p>
        </div>
      </div>
    </div>
  )
}

export default App
