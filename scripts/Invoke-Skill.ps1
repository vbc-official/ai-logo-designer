<#
.SYNOPSIS
PowerShell runner for ai-logo-designer.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-logo-designer'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'Khi người dùng cần thiết kế logo mới cho startup, sản phẩm SaaS, thương hiệu F&B, bán lẻ hoặc dự án cá nhân',
    'Khi cần tư vấn lựa chọn loại hình logo (archetype) phù hợp với giai đoạn phát triển và ngân sách nhận diện',
    'Khi cần chuẩn hóa bảng màu (HEX/RGB/CMYK), cặp font chữ, khoảng trắng an toàn (clear space) và biến thể đơn sắc/âm bản'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Logo Designer - Design logos and complete brand identity kits | Thiết kế logo và bộ nhận diện thương hiệu'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
