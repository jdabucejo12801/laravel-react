<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProductRequest extends FormRequest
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
        $productId = $this->route('product');

        return [
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'sku' => "sometimes|required|string|max:255|unique:products,sku,{$productId}",
            'barcode' => "nullable|string|max:255|unique:products,barcode,{$productId}",
            'category' => 'nullable|string|max:255',
            'unit' => 'sometimes|required|string|max:50',
            'cost_price' => 'sometimes|required|numeric|min:0',
            'selling_price' => 'sometimes|required|numeric|min:0',
            'min_stock_level' => 'sometimes|required|integer|min:0',
            'image_path' => 'nullable|string|max:255',
            'is_active' => 'sometimes|boolean',
        ];
    }
}
