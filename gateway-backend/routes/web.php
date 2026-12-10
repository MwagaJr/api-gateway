<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ApiGatewayController;


Route::get('/', function () {
    return view('welcome');
});


Route::get('/gateway', [ApiGatewayController::class, 'index'])->name('gateway.index');

// Collection routes live in routes/api.php (used by the React front end).

