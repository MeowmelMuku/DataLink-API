package com.iwe3.hzl.pojo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MyComment {
    private Integer commentId;
    private String orderId;
    private String openid;
    private String nickname;
    private String comment;
    private Integer tableId;
    private Integer score;
    //处理时间的注解
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
    private Date createtime;
}
