package com.example.demoSpringBootJava.service.impl;

import java.math.BigDecimal;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TimeZone;

import org.springframework.stereotype.Service;

import com.example.demoSpringBootJava.config.VNPayConfig;
import com.example.demoSpringBootJava.dto.PaymentRequestDto;
import com.example.demoSpringBootJava.entity.Order;
import com.example.demoSpringBootJava.repository.OrderRepository;
import com.example.demoSpringBootJava.service.PaymentService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class VNPayServiceImpl implements PaymentService {

    private final VNPayConfig vnpayConfig;
    private final OrderRepository orderRepository;

    @Override
    public String createPaymentUrl(PaymentRequestDto request) throws Exception {

        Order order = orderRepository.findById(request.getOrderId())
                .orElseThrow(() -> new RuntimeException("Order not found"));

        BigDecimal totalAmount = order.getItems().stream()
                .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long amount = totalAmount.multiply(new BigDecimal("100")).longValue();

        String vnp_TxnRef = String.valueOf(order.getId());
        String orderInfo = "Thanh toan don hang #" + order.getId();

        Map<String, String> vnp_Params = new LinkedHashMap<>();
        vnp_Params.put("vnp_Version", "2.1.0");
        vnp_Params.put("vnp_Command", "pay");
        vnp_Params.put("vnp_TmnCode", vnpayConfig.getTmnCode());
        vnp_Params.put("vnp_Amount", String.valueOf(amount));
        vnp_Params.put("vnp_CurrCode", "VND");
        vnp_Params.put("vnp_TxnRef", vnp_TxnRef);
        vnp_Params.put("vnp_OrderInfo", orderInfo);
        vnp_Params.put("vnp_OrderType", "other");
        vnp_Params.put("vnp_Locale", "vn");
        vnp_Params.put("vnp_ReturnUrl", vnpayConfig.getReturnUrl());
        vnp_Params.put("vnp_IpAddr", "127.0.0.1");

        Calendar cld = Calendar.getInstance(TimeZone.getTimeZone("Asia/Ho_Chi_Minh"));
        SimpleDateFormat formatter = new SimpleDateFormat("yyyyMMddHHmmss");
        vnp_Params.put("vnp_CreateDate", formatter.format(cld.getTime()));

        cld.add(Calendar.MINUTE, 15);
        vnp_Params.put("vnp_ExpireDate", formatter.format(cld.getTime()));

        List<String> fieldNames = new ArrayList<>(vnp_Params.keySet());
        Collections.sort(fieldNames);

        StringBuilder hashData = new StringBuilder();
        StringBuilder query = new StringBuilder();

        for (String fieldName : fieldNames) {
            String fieldValue = vnp_Params.get(fieldName);

            hashData.append(fieldName).append("=").append(fieldValue).append("&");

            query.append(fieldName)
                    .append("=")
                    .append(URLEncoder.encode(fieldValue, StandardCharsets.UTF_8))
                    .append("&");
        }

        hashData.setLength(hashData.length() - 1); // remove last "&"
        query.setLength(query.length() - 1);       // remove last "&"

        String secureHash = vnpayConfig.hmacSHA512(
                vnpayConfig.getSecretKey(),
                hashData.toString()
        );

        return vnpayConfig.getVnpayUrl()
                + "?"
                + query
                + "&vnp_SecureHash="
                + secureHash;
    }

    @Override
    public Map<String, String> processPaymentReturn(Map<String, String> params) throws Exception {

        Map<String, String> result = new HashMap<>();

        String vnp_SecureHash = params.get("vnp_SecureHash");

        Map<String, String> hashCheckParams = new HashMap<>(params);
        hashCheckParams.remove("vnp_SecureHash");

        String hashData = vnpayConfig.hashAllFields(hashCheckParams);

        if (vnp_SecureHash != null &&
                vnp_SecureHash.equals(vnpayConfig.hmacSHA512(vnpayConfig.getSecretKey(), hashData))) {

            String orderIdStr = params.get("vnp_TxnRef");
            String responseCode = params.get("vnp_ResponseCode");
            String transactionStatus = params.get("vnp_TransactionStatus");

            if (orderIdStr == null) throw new RuntimeException("Missing vnp_TxnRef");

            Long orderId = Long.parseLong(orderIdStr);
            Order order = orderRepository.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found"));

            if ("00".equals(responseCode) && "00".equals(transactionStatus)) {
                order.setStatus("PAID");
                result.put("status", "SUCCESS");
                result.put("message", "Thanh toán thành công!");
            } else {
                order.setStatus("PAYMENT_FAILED");
                result.put("status", "FAILED");
                result.put("message", "Thanh toán thất bại! Mã lỗi: " + responseCode);
            }

            orderRepository.save(order);

            // 🔥 Thêm dòng này để frontend nhận orderId
            result.put("orderId", orderIdStr);

        } else {
            result.put("status", "INVALID_SIGNATURE");
            result.put("message", "Chữ ký không hợp lệ!");
        }

        return result;
    }
}
