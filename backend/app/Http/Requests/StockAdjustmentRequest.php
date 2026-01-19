<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StockAdjustmentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'type' => 'required|in:in,out,adjustment',
            'quantity' => 'required_if:type,in,out|integer|min:1',
            'new_stock' => 'required_if:type,adjustment|integer|min:0',
            'notes' => 'nullable|string|max:500',
        ];
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'type.required' => 'Adjustment type is required',
            'type.in' => 'Invalid adjustment type',
            'quantity.required_if' => 'Quantity is required for stock in/out',
            'new_stock.required_if' => 'New stock value is required for adjustment',
        ];
    }
}
