package com.iwe3.hzl.api;

import com.iwe3.hzl.pojo.Detail;
import lombok.Data;

import java.util.List;

/*
 * 封装小程序传至后端的订单信息
 */
@Data
public class OrderMap {

    private String orderId;

    private Integer tableId;

    private Integer status;

    private Integer totalPrice;

    private List<Detail> orderDetailList;
}
